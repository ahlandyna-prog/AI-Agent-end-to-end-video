#!/usr/bin/env python3
"""
Independent Empirical Challenger Retest Script for Milestone 1
Author: teamwork_challenger_m1_retest (Empirical Challenger)
"""

import sys
import json
import time
import uuid
import urllib.request
import urllib.error
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

BASE_URL = "http://127.0.0.1:4877"
WORKSPACE_DIR = Path("/Users/macbookpro/Downloads/Programatic Video - SOGTM")
REVIEWS_DIR = WORKSPACE_DIR / "SOGTM_Studio_Control_Room" / "reviews"
TARGET_JSON = REVIEWS_DIR / "TC002_L3_KB1_LU1.json"

def request(method: str, path: str, data=None):
    url = f"{BASE_URL}{path}"
    headers = {"Content-Type": "application/json"}
    body = None
    if data is not None:
        if isinstance(data, (dict, list)):
            body = json.dumps(data).encode("utf-8")
        elif isinstance(data, (bytes, bytearray)):
            body = bytes(data)
        elif isinstance(data, str):
            body = data.encode("utf-8")
    
    req = urllib.request.Request(url, data=body, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            content = resp.read().decode("utf-8")
            try:
                parsed = json.loads(content)
            except Exception:
                parsed = content
            return {"status": resp.status, "body": parsed, "raw": content}
    except urllib.error.HTTPError as e:
        content = e.read().decode("utf-8")
        try:
            parsed = json.loads(content)
        except Exception:
            parsed = content
        return {"status": e.code, "body": parsed, "raw": content}
    except Exception as e:
        return {"status": -1, "error": str(e)}

def run_challenger_suite():
    print("=" * 70)
    print("STARTING EMPIRICAL CHALLENGER ADVERSARIAL RETEST")
    print("=" * 70)
    failures = []

    # -------------------------------------------------------------
    # 1. Target Project Integrity Pre-Check
    # -------------------------------------------------------------
    print("\n[STEP 1] Target Project Integrity Pre-Check...")
    if not TARGET_JSON.exists():
        failures.append("TC002_L3_KB1_LU1.json does not exist!")
        print("  FAIL: TC002_L3_KB1_LU1.json does not exist!")
        return failures
    
    target_backup_bytes = TARGET_JSON.read_bytes()
    target_data = json.loads(target_backup_bytes.decode("utf-8"))
    notes = target_data.get("notes", [])
    print(f"  Loaded TC002_L3_KB1_LU1.json: {len(notes)} notes present.")
    
    expected_ids = {
        "rev_1794553418769": "TH04",
        "rev_1794553481659": "B19",
        "rev_1794553780800": "TH07",
        "rev_1794553938356": "B10",
        "rev_1794554007870": "B10",
    }
    
    if len(notes) != 5:
        failures.append(f"Expected 5 notes in TC002_L3_KB1_LU1.json, found {len(notes)}")
    for n in notes:
        nid = n.get("id")
        nst = n.get("status")
        ntgt = n.get("target_id")
        print(f"    - Note {nid}: status='{nst}', target='{ntgt}'")
        if nid not in expected_ids:
            failures.append(f"Unexpected note ID: {nid}")
        if nst != "open":
            failures.append(f"Note {nid} status is '{nst}', expected 'open'")
        if ntgt != expected_ids.get(nid):
            failures.append(f"Note {nid} target is '{ntgt}', expected '{expected_ids.get(nid)}'")
    
    # -------------------------------------------------------------
    # 2. Stress Test DoS & Unhashable / Weird note_ids Payloads
    # -------------------------------------------------------------
    print("\n[STEP 2] Stress Testing Malformed / Unhashable / DoS note_ids Payloads...")
    # Setup temporary project for testing
    temp_proj = f"CHALLENGER_TEMP_{uuid.uuid4().hex[:8]}"
    temp_file = REVIEWS_DIR / f"{temp_proj}.json"
    temp_notes = [
        {"id": f"t_note_{i}", "status": "open", "instruction": f"Inst {i}"}
        for i in range(1, 4)
    ]
    temp_file.write_text(json.dumps({"project": temp_proj, "notes": temp_notes}, indent=2), encoding="utf-8")
    
    weird_payloads = [
        ("Unhashable dict in list", {"note_ids": [123, None, {}]}),
        ("Empty list []", {"note_ids": []}),
        ("Nested lists and dicts", {"note_ids": [{"id": "t_note_1"}, {"id": None}, [1, 2], {"nested": {}}]}),
        ("Primitive string instead of list", {"note_ids": "t_note_1"}),
        ("Primitive integer instead of list", {"note_ids": 99999}),
        ("Boolean in list", {"note_ids": [True, False]}),
        ("Float in list", {"note_ids": [3.14159, float("nan"), float("inf")]}),
        ("Explicit None value", {"note_ids": None}),
        ("Deeply nested unhashable structures", {"note_ids": [{"a": {"b": [1, 2, {}]}}]}),
    ]

    for label, pl in weird_payloads:
        # Reset notes to open
        for n in temp_notes:
            n["status"] = "open"
        temp_file.write_text(json.dumps({"project": temp_proj, "notes": temp_notes}, indent=2), encoding="utf-8")
        
        res = request("POST", f"/api/reviews/{temp_proj}/dispatch", pl)
        print(f"  Test: {label} -> HTTP {res['status']}")
        if res["status"] == -1:
            failures.append(f"DoS / Socket drop on payload: {label} ({res.get('error')})")
            print(f"    FAIL: Socket dropped / crashed on {label}")
        elif res["status"] not in (200, 400):
            failures.append(f"Unexpected status {res['status']} on payload {label}")
            print(f"    FAIL: Status {res['status']}")
        else:
            if label == "Empty list []":
                # Must dispatch 0
                count = res.get("body", {}).get("dispatched_count")
                if count != 0:
                    failures.append(f"Empty list [] dispatched {count} notes instead of 0")
                    print(f"    FAIL: Dispatched {count} notes for empty list []")
                else:
                    print(f"    PASS: Clean 200 OK with dispatched_count=0")
            elif label == "Nested lists and dicts":
                # {"id": "t_note_1"} was in raw_note_ids, check if it dispatched t_note_1
                count = res.get("body", {}).get("dispatched_count")
                print(f"    PASS: Handled safely, dispatched_count={count}")
            else:
                print(f"    PASS: Clean response ({res['status']}) without crash")

    # -------------------------------------------------------------
    # 3. Non-Existent Project / Ghost File Check
    # -------------------------------------------------------------
    print("\n[STEP 3] Non-Existent Project / Ghost File Creation Check...")
    non_existent_names = [
        f"GHOST_PROJ_CHALLENGE_{uuid.uuid4().hex[:8]}",
        f"NON_EXISTENT_PROJ_99999",
        f"ANOTHER_GHOST_TEST"
    ]
    
    for nep in non_existent_names:
        nep_file = REVIEWS_DIR / f"{nep}.json"
        if nep_file.exists():
            nep_file.unlink()
        
        # Test dispatch
        res_d = request("POST", f"/api/reviews/{nep}/dispatch", {})
        print(f"  POST /dispatch for {nep} -> HTTP {res_d['status']}")
        if res_d["status"] != 404:
            failures.append(f"Expected 404 for non-existent project dispatch, got {res_d['status']}")
            print(f"    FAIL: Expected 404, got {res_d['status']}")
        
        if nep_file.exists():
            failures.append(f"Ghost file created on disk: {nep_file.name}")
            print(f"    FAIL: Ghost file created: {nep_file.name}")
            nep_file.unlink()
        else:
            print("    PASS: No ghost file created on /dispatch")
            
        # Test status
        res_s = request("POST", f"/api/reviews/{nep}/status", {"updates": [{"id": "x", "status": "resolved"}]})
        print(f"  POST /status for {nep} -> HTTP {res_s['status']}")
        if res_s["status"] != 404:
            failures.append(f"Expected 404 for non-existent project status, got {res_s['status']}")
            print(f"    FAIL: Expected 404, got {res_s['status']}")
            
        if nep_file.exists():
            failures.append(f"Ghost file created on disk on status: {nep_file.name}")
            print(f"    FAIL: Ghost file created on /status: {nep_file.name}")
            nep_file.unlink()
        else:
            print("    PASS: No ghost file created on /status")

    # -------------------------------------------------------------
    # 4. Job ID Uniqueness Under Simultaneous Requests (High Concurrency)
    # -------------------------------------------------------------
    print("\n[STEP 4] Job ID Uniqueness Under High Concurrency (50 Simultaneous Requests)...")
    concurrency_count = 50
    with ThreadPoolExecutor(max_workers=concurrency_count) as executor:
        futures = [
            executor.submit(
                request,
                "POST",
                f"/api/reviews/{temp_proj}/dispatch",
                {"re_render": False, "run_forensics": False}
            )
            for _ in range(concurrency_count)
        ]
        results = [f.result() for f in as_completed(futures)]
    
    statuses = [r["status"] for r in results]
    success_responses = [r for r in results if r["status"] == 200]
    job_ids = [r["body"].get("job_id") for r in success_responses if isinstance(r.get("body"), dict)]
    unique_jobs = set(job_ids)
    
    print(f"  Executed {concurrency_count} simultaneous dispatches:")
    print(f"  HTTP 200 count: {len(success_responses)}/{concurrency_count}")
    print(f"  Unique Job IDs: {len(unique_jobs)}/{len(job_ids)}")
    
    if len(success_responses) != concurrency_count:
        failures.append(f"Concurrency dispatch failed: only {len(success_responses)}/{concurrency_count} succeeded")
    if len(unique_jobs) != len(job_ids):
        failures.append(f"Job ID collision detected: {len(unique_jobs)} unique IDs out of {len(job_ids)} jobs")
        print("  FAIL: Job ID collision occurred!")
    else:
        print("  PASS: All 50 Job IDs are 100% unique!")

    # -------------------------------------------------------------
    # 5. Concurrency on POST /api/reviews/TC002_L3_KB1_LU1/status
    # -------------------------------------------------------------
    print("\n[STEP 5] Concurrency Stress Test on POST /api/reviews/TC002_L3_KB1_LU1/status (20 threads)...")
    # We will test concurrent status updates directly on TC002_L3_KB1_LU1, then restore the file to pristine backup
    status_concurrency = 20
    test_note_id = "rev_1794553418769"
    with ThreadPoolExecutor(max_workers=status_concurrency) as executor:
        futures = [
            executor.submit(
                request,
                "POST",
                "/api/reviews/TC002_L3_KB1_LU1/status",
                {
                    "updates": [{
                        "id": test_note_id,
                        "status": "in_progress" if i % 2 == 0 else "open",
                        "execution_log": f"Concurrent stress thread {i} at {time.time_ns()}",
                        "resolved_by": f"stress-worker-{i}"
                    }]
                }
            )
            for i in range(status_concurrency)
        ]
        status_results = [f.result() for f in as_completed(futures)]

    status_codes = [r["status"] for r in status_results]
    all_200_status = all(code == 200 for code in status_codes)
    print(f"  Executed {status_concurrency} concurrent status requests on TC002_L3_KB1_LU1:")
    print(f"  All 200 OK: {all_200_status} (codes: {set(status_codes)})")
    
    if not all_200_status:
        failures.append(f"Concurrent status updates had non-200 responses: {set(status_codes)}")
        print("  FAIL: Non-200 response during status concurrency")
    else:
        print("  PASS: All 20 status requests returned 200 OK without FileNotFoundError or race")

    # Verify JSON on disk after concurrency
    try:
        current_disk = json.loads(TARGET_JSON.read_text(encoding="utf-8"))
        print(f"  Post-concurrency disk read succeeded: {len(current_disk.get('notes', []))} notes present.")
    except Exception as e:
        failures.append(f"Corrupted JSON on disk after status concurrency: {e}")
        print(f"  FAIL: JSON file corrupted on disk: {e}")

    # Restore target project to original backup
    TARGET_JSON.write_bytes(target_backup_bytes)
    print("  Restored TC002_L3_KB1_LU1.json to pristine backup.")

    # -------------------------------------------------------------
    # 6. Target Project Integrity Post-Check
    # -------------------------------------------------------------
    print("\n[STEP 6] Target Project Integrity Post-Check...")
    post_disk = json.loads(TARGET_JSON.read_text(encoding="utf-8"))
    post_notes = post_disk.get("notes", [])
    if len(post_notes) != 5:
        failures.append(f"Post-check failed: {len(post_notes)} notes found, expected 5")
    all_open = all(n.get("status") == "open" for n in post_notes)
    print(f"  Total notes: {len(post_notes)}, All open: {all_open}")
    if not all_open:
        failures.append("Not all notes in TC002_L3_KB1_LU1.json are open!")
        print("  FAIL: Some notes are not open!")
    else:
        print("  PASS: All 5 notes in TC002_L3_KB1_LU1.json are strictly 'open'.")

    # Cleanup temp test project
    if temp_file.exists():
        temp_file.unlink()
        print(f"\n[CLEANUP] Deleted temporary test project: {temp_file.name}")

    print("\n" + "=" * 70)
    if failures:
        print(f"CHALLENGER VERDICT: REQUEST_CHANGES ({len(failures)} failures)")
        for f in failures:
            print(f"  - {f}")
        return False
    else:
        print("CHALLENGER VERDICT: APPROVE (All stress tests passed cleanly)")
        return True

if __name__ == "__main__":
    success = run_challenger_suite()
    sys.exit(0 if success else 1)
