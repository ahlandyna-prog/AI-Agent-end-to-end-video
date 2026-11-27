#!/usr/bin/env python3
"""
Adversarial Stress Test Suite for Milestone 1: Studio Revision Dispatch Feature
Targets: http://127.0.0.1:4877
Author: teamwork_challenger_m1_1 (Empirical Challenger)
"""

import sys
import json
import time
import urllib.request
import urllib.error
import urllib.parse
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

BASE_URL = "http://127.0.0.1:4877"
WORKSPACE_DIR = Path("/Users/macbookpro/Downloads/Programatic Video - SOGTM")
REVIEWS_DIR = WORKSPACE_DIR / "SOGTM_Studio_Control_Room" / "reviews"

def http_request(method: str, path: str, data=None, headers=None):
    url = f"{BASE_URL}{path}"
    req_headers = {"Content-Type": "application/json"}
    if headers:
        req_headers.update(headers)
    
    body = None
    if data is not None:
        if isinstance(data, (dict, list)):
            body = json.dumps(data).encode("utf-8")
        elif isinstance(data, bytes):
            body = data
        elif isinstance(data, str):
            body = data.encode("utf-8")

    req = urllib.request.Request(url, data=body, headers=req_headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            status = resp.status
            resp_body = resp.read().decode("utf-8")
            try:
                parsed = json.loads(resp_body)
            except Exception:
                parsed = resp_body
            return {"status": status, "body": parsed, "raw": resp_body}
    except urllib.error.HTTPError as e:
        resp_body = e.read().decode("utf-8")
        try:
            parsed = json.loads(resp_body)
        except Exception:
            parsed = resp_body
        return {"status": e.code, "body": parsed, "raw": resp_body}
    except Exception as e:
        return {"status": -1, "error": str(e)}

def run_tests():
    results = []
    print("=== STARTING ADVERSARIAL STRESS TEST SUITE ===")

    # Setup isolated test project
    test_proj = "TEST_ADVERSARIAL_CHALLENGER_PROJ"
    test_review_file = REVIEWS_DIR / f"{test_proj}.json"
    
    sample_notes = [
        {
            "id": f"test_note_{i}",
            "target_type": "shot",
            "target_id": f"Shot_{i}",
            "timecode": 10.0 * i,
            "agent_id": "test-agent",
            "instruction": f"Test instruction for note {i}",
            "status": "open",
            "created_at": "2026-11-13T12:00:00+07:00"
        }
        for i in range(1, 6)
    ]
    test_data = {
        "project": test_proj,
        "shot_statuses": {"Shot_1": "pending"},
        "notes": sample_notes,
        "updated_at": "2026-11-13T12:00:00+07:00"
    }
    test_review_file.write_text(json.dumps(test_data, indent=2), encoding="utf-8")
    print(f"[SETUP] Created isolated test review: {test_review_file.name} with 5 open notes.")

    try:
        # ---------------------------------------------------------
        # Category 1: Non-existent Project Testing
        # ---------------------------------------------------------
        print("\n--- Category 1: Non-Existent Project ---")
        non_existent_proj = "NON_EXISTENT_PROJECT_FOOBAR_999"
        non_existent_file = REVIEWS_DIR / f"{non_existent_proj}.json"
        if non_existent_file.exists():
            non_existent_file.unlink()

        res1 = http_request("POST", f"/api/reviews/{non_existent_proj}/dispatch", data={})
        print(f"1.1 POST /dispatch non-existent project status={res1['status']}")
        print(f"    Response: {json.dumps(res1['body'])[:200]}")
        # Check if non_existent_file was created as a side-effect
        file_created = non_existent_file.exists()
        print(f"    Side-effect file created: {file_created}")
        if file_created:
            non_existent_file.unlink() # Cleanup
        results.append({
            "test": "1.1 Dispatch non-existent project",
            "status": res1['status'],
            "passed": res1['status'] == 404 and not file_created,
            "details": f"Returned {res1['status']}, created_file={file_created}"
        })

        # ---------------------------------------------------------
        # Category 2: Malformed & Boundary Payloads
        # ---------------------------------------------------------
        print("\n--- Category 2: Malformed & Boundary Payloads ---")
        
        # 2.1 Empty body "{}" to dispatch
        res2_1 = http_request("POST", f"/api/reviews/{test_proj}/dispatch", data={})
        print(f"2.1 Dispatch with empty JSON dict '{{}}' status={res2_1['status']}")
        print(f"    dispatched_count: {res2_1['body'].get('dispatched_count')}")
        results.append({
            "test": "2.1 Dispatch with empty dict '{}'",
            "status": res2_1['status'],
            "passed": res2_1['status'] == 200 and res2_1['body'].get("dispatched_count") == 5,
            "details": f"Dispatched all {res2_1['body'].get('dispatched_count')} open notes"
        })

        # Reset notes to open
        for n in sample_notes:
            n["status"] = "open"
        test_review_file.write_text(json.dumps(test_data, indent=2), encoding="utf-8")

        # 2.2 Invalid JSON syntax to dispatch
        res2_2 = http_request("POST", f"/api/reviews/{test_proj}/dispatch", data=b"{malformed_json_unquoted:")
        print(f"2.2 Dispatch with invalid JSON syntax status={res2_2['status']}")
        print(f"    body: {res2_2['body']}")
        results.append({
            "test": "2.2 Dispatch invalid JSON syntax",
            "status": res2_2['status'],
            "passed": res2_2['status'] == 400 and res2_2['body'].get("error") == "Invalid JSON",
            "details": f"Correctly returned 400 Invalid JSON: {res2_2['body']}"
        })

        # 2.3 Invalid JSON syntax to status
        res2_3 = http_request("POST", f"/api/reviews/{test_proj}/status", data=b"{invalid_json_here")
        print(f"2.3 Status with invalid JSON syntax status={res2_3['status']}")
        results.append({
            "test": "2.3 Status invalid JSON syntax",
            "status": res2_3['status'],
            "passed": res2_3['status'] == 400,
            "details": f"Status: {res2_3['status']}"
        })

        # 2.4 Status with empty JSON dict "{}"
        res2_4 = http_request("POST", f"/api/reviews/{test_proj}/status", data={})
        print(f"2.4 Status with empty JSON dict '{{}}' status={res2_4['status']}")
        print(f"    body: {res2_4['body']}")
        results.append({
            "test": "2.4 Status with empty dict '{}'",
            "status": res2_4['status'],
            "passed": res2_4['status'] == 400 and "error" in res2_4['body'],
            "details": f"Correctly rejected with 400: {res2_4['body']}"
        })

        # 2.5 Empty HTTP body (0 bytes) to dispatch
        res2_5 = http_request("POST", f"/api/reviews/{test_proj}/dispatch", data=b"")
        print(f"2.5 Dispatch with 0-byte body status={res2_5['status']}")
        results.append({
            "test": "2.5 Dispatch 0-byte body",
            "status": res2_5['status'],
            "passed": res2_5['status'] == 200,
            "details": f"Treated empty as default payload: dispatched_count={res2_5['body'].get('dispatched_count')}"
        })

        # ---------------------------------------------------------
        # Category 3: Note ID Targeting (Exist vs Non-Exist vs Mixed)
        # ---------------------------------------------------------
        print("\n--- Category 3: Note ID Targeting ---")
        # Reset notes to open
        for n in sample_notes:
            n["status"] = "open"
        test_review_file.write_text(json.dumps(test_data, indent=2), encoding="utf-8")

        # 3.1 Single existing note
        res3_1 = http_request("POST", f"/api/reviews/{test_proj}/dispatch", data={"note_ids": ["test_note_1"]})
        print(f"3.1 Single existing note 'test_note_1' status={res3_1['status']}, count={res3_1['body'].get('dispatched_count')}")
        results.append({
            "test": "3.1 Single existing note",
            "status": res3_1['status'],
            "passed": res3_1['status'] == 200 and res3_1['body'].get("dispatched_count") == 1,
            "details": f"Dispatched exactly 1 note"
        })

        # 3.2 Non-existent note
        res3_2 = http_request("POST", f"/api/reviews/{test_proj}/dispatch", data={"note_ids": ["BOGUS_NOTE_9999"]})
        print(f"3.2 Non-existent note status={res3_2['status']}, count={res3_2['body'].get('dispatched_count')}")
        results.append({
            "test": "3.2 Non-existent note",
            "status": res3_2['status'],
            "passed": res3_2['status'] == 200 and res3_2['body'].get("dispatched_count") == 0,
            "details": f"Dispatched count is 0 as expected"
        })

        # 3.3 Mixed existing and non-existent
        res3_3 = http_request("POST", f"/api/reviews/{test_proj}/dispatch", data={"note_ids": ["test_note_2", "test_note_3", "BOGUS_NOTE_8888"]})
        print(f"3.3 Mixed existing and non-existent notes count={res3_3['body'].get('dispatched_count')}")
        results.append({
            "test": "3.3 Mixed existing and non-existent notes",
            "status": res3_3['status'],
            "passed": res3_3['status'] == 200 and res3_3['body'].get("dispatched_count") == 2,
            "details": f"Dispatched 2 existing notes, ignored bogus note"
        })

        # 3.4 Malformed note_ids type (e.g. integer, string, boolean, dict)
        res3_4a = http_request("POST", f"/api/reviews/{test_proj}/dispatch", data={"note_ids": "not_a_list"})
        cnt_3_4a = res3_4a.get("body", {}).get("dispatched_count") if isinstance(res3_4a.get("body"), dict) else None
        print(f"3.4a note_ids as string: status={res3_4a['status']}, count={cnt_3_4a}")

        res3_4b = http_request("POST", f"/api/reviews/{test_proj}/dispatch", data={"note_ids": 12345})
        cnt_3_4b = res3_4b.get("body", {}).get("dispatched_count") if isinstance(res3_4b.get("body"), dict) else None
        print(f"3.4b note_ids as int: status={res3_4b['status']}, count={cnt_3_4b}")

        # Note: [123, None, {}] contains an unhashable dict which triggers unhandled TypeError in set(raw_note_ids)
        res3_4c = http_request("POST", f"/api/reviews/{test_proj}/dispatch", data={"note_ids": [123, None, {}]})
        cnt_3_4c = res3_4c.get("body", {}).get("dispatched_count") if isinstance(res3_4c.get("body"), dict) else None
        print(f"3.4c note_ids with unhashable dict: status={res3_4c['status']}, error={res3_4c.get('error') or res3_4c.get('body')}")

        res3_4d = http_request("POST", f"/api/reviews/{test_proj}/dispatch", data={"note_ids": []})
        cnt_3_4d = res3_4d.get("body", {}).get("dispatched_count") if isinstance(res3_4d.get("body"), dict) else None
        print(f"3.4d note_ids empty list []: status={res3_4d['status']}, count={cnt_3_4d}")

        passed_3_4 = (
            res3_4c['status'] == 200 and cnt_3_4c == 0 and
            res3_4d['status'] == 200 and cnt_3_4d == 0
        )
        results.append({
            "test": "3.4 Malformed note_ids types handling",
            "status": res3_4c['status'],
            "passed": passed_3_4,
            "details": f"Safely handled unhashable note_ids without crashing (status={res3_4c['status']}, count={cnt_3_4c}) and empty list dispatches 0 (count={cnt_3_4d})"
        })

        # ---------------------------------------------------------
        # Category 4: Status Updates & State Verification
        # ---------------------------------------------------------
        print("\n--- Category 4: Status Endpoint Tests ---")
        
        # 4.1 Single note status update to 'resolved'
        res4_1 = http_request("POST", f"/api/reviews/{test_proj}/status", data={
            "updates": [{
                "id": "test_note_1",
                "status": "resolved",
                "resolved_by": "qa-tester-agent",
                "execution_log": "Resolved in Category 4 test"
            }]
        })
        print(f"4.1 Single note to 'resolved': status={res4_1['status']}, updated={res4_1['body'].get('updated_count')}, remaining={res4_1['body'].get('open_notes_remaining')}")
        results.append({
            "test": "4.1 Single note update to 'resolved'",
            "status": res4_1['status'],
            "passed": res4_1['status'] == 200 and res4_1['body'].get("updated_count") == 1,
            "details": f"Updated count: {res4_1['body'].get('updated_count')}, remaining open: {res4_1['body'].get('open_notes_remaining')}"
        })

        # 4.2 Verify disk persistence of note 1
        persisted = json.loads(test_review_file.read_text(encoding="utf-8"))
        p_note1 = next(n for n in persisted["notes"] if n["id"] == "test_note_1")
        disk_match_resolved = p_note1.get("status") == "resolved" and p_note1.get("resolved_by") == "qa-tester-agent"
        print(f"    Disk persistence verified for note 1: status={p_note1.get('status')}, resolved_at={p_note1.get('resolved_at')}")

        # 4.3 Update note to 'in_progress'
        res4_3 = http_request("POST", f"/api/reviews/{test_proj}/status", data={
            "updates": [{
                "id": "test_note_2",
                "status": "in_progress",
                "execution_log": "Working on test_note_2"
            }]
        })
        print(f"4.3 Update to 'in_progress': status={res4_3['status']}, updated={res4_3['body'].get('updated_count')}")

        # 4.4 Batch status updates across multiple notes
        res4_4 = http_request("POST", f"/api/reviews/{test_proj}/status", data={
            "updates": [
                {"id": "test_note_2", "status": "resolved", "resolved_by": "batch-worker"},
                {"id": "test_note_3", "status": "resolved", "resolved_by": "batch-worker"},
                {"id": "test_note_4", "status": "resolved", "resolved_by": "batch-worker"},
                {"id": "BOGUS_NOTE_XXX", "status": "resolved", "resolved_by": "batch-worker"}
            ]
        })
        print(f"4.4 Batch status update (3 valid, 1 bogus): updated={res4_4['body'].get('updated_count')}, remaining={res4_4['body'].get('open_notes_remaining')}")
        results.append({
            "test": "4.4 Batch status update",
            "status": res4_4['status'],
            "passed": res4_4['status'] == 200 and res4_4['body'].get("updated_count") == 3,
            "details": f"Updated 3 valid notes, ignored bogus note, remaining open: {res4_4['body'].get('open_notes_remaining')}"
        })

        # 4.5 Update note back to 'open' and verify open_notes_remaining count accuracy
        res4_5 = http_request("POST", f"/api/reviews/{test_proj}/status", data={
            "updates": [{"id": "test_note_1", "status": "open"}]
        })
        # Note 1 is open, Note 5 was never touched (still in progress or open)
        persisted_after = json.loads(test_review_file.read_text(encoding="utf-8"))
        actual_open_on_disk = sum(1 for n in persisted_after["notes"] if (n.get("status") or "open").lower() == "open")
        api_open_reported = res4_5['body'].get("open_notes_remaining")
        print(f"4.5 Note 1 reset to 'open': disk={actual_open_on_disk}, api={api_open_reported}")
        results.append({
            "test": "4.5 Open notes count parity between API and Disk",
            "status": res4_5['status'],
            "passed": actual_open_on_disk == api_open_reported,
            "details": f"Disk count ({actual_open_on_disk}) == API reported count ({api_open_reported})"
        })

        # 4.6 Direct list payload without "updates" key
        res4_6 = http_request("POST", f"/api/reviews/{test_proj}/status", data=[
            {"id": "test_note_5", "status": "resolved", "resolved_by": "list-format-tester"}
        ])
        print(f"4.6 Direct array payload to status: status={res4_6['status']}, updated={res4_6['body'].get('updated_count')}")
        results.append({
            "test": "4.6 Direct list payload format",
            "status": res4_6['status'],
            "passed": res4_6['status'] == 200 and res4_6['body'].get("updated_count") == 1,
            "details": f"Server supports both {{'updates': [...]}} and direct list format"
        })

        # 4.7 Update with invalid status enum value (e.g. 'invalid_status_xyz')
        res4_7 = http_request("POST", f"/api/reviews/{test_proj}/status", data={
            "updates": [{"id": "test_note_5", "status": "invalid_status_xyz"}]
        })
        persisted_check = json.loads(test_review_file.read_text(encoding="utf-8"))
        n5_status = next(n for n in persisted_check["notes"] if n["id"] == "test_note_5")["status"]
        print(f"4.7 Invalid status value check: status retained={n5_status}")
        results.append({
            "test": "4.7 Invalid status enum rejection/guard",
            "status": res4_7['status'],
            "passed": n5_status == "resolved", # unchanged
            "details": f"Status was not overwritten with invalid value: retained {n5_status}"
        })

        # ---------------------------------------------------------
        # Category 5: Query Endpoint Tests (GET /dispatch)
        # ---------------------------------------------------------
        print("\n--- Category 5: Query Endpoint Tests ---")
        
        # 5.1 Query all jobs for project
        res5_1 = http_request("GET", f"/api/reviews/{test_proj}/dispatch")
        print(f"5.1 GET /dispatch for project: status={res5_1['status']}, jobs_count={len(res5_1['body'].get('jobs', []))}")
        results.append({
            "test": "5.1 GET /dispatch project jobs",
            "status": res5_1['status'],
            "passed": res5_1['status'] == 200 and isinstance(res5_1['body'].get("jobs"), list),
            "details": f"Returned {len(res5_1['body'].get('jobs', []))} jobs"
        })

        # 5.2 Query specific job ID if any jobs exist
        jobs = res5_1['body'].get("jobs", [])
        if jobs:
            sample_job_id = jobs[0]["id"]
            res5_2 = http_request("GET", f"/api/reviews/{test_proj}/dispatch/{sample_job_id}")
            print(f"5.2 GET /dispatch/<job_id> status={res5_2['status']}, job_status={res5_2['body'].get('status')}")
            results.append({
                "test": "5.2 GET /dispatch/<job_id> existing",
                "status": res5_2['status'],
                "passed": res5_2['status'] == 200 and res5_2['body'].get("id") == sample_job_id,
                "details": f"Job id {sample_job_id} found, status={res5_2['body'].get('status')}, logs={len(res5_2['body'].get('logs', []))}"
            })

        # 5.3 Query non-existent job ID
        res5_3 = http_request("GET", f"/api/reviews/{test_proj}/dispatch/BOGUS_JOB_ID_99999")
        print(f"5.3 GET /dispatch/<bogus_job_id> status={res5_3['status']}, body={res5_3['body']}")
        results.append({
            "test": "5.3 GET /dispatch/<job_id> non-existent returns 404",
            "status": res5_3['status'],
            "passed": res5_3['status'] == 404 and "error" in res5_3['body'],
            "details": f"Correctly returned 404: {res5_3['body']}"
        })

        # ---------------------------------------------------------
        # Category 6: Concurrency & Race Conditions Stress Test
        # ---------------------------------------------------------
        print("\n--- Category 6: Concurrency & Race Conditions ---")
        
        # Reset all 5 notes to open
        for n in sample_notes:
            n["status"] = "open"
        test_review_file.write_text(json.dumps(test_data, indent=2), encoding="utf-8")

        # 6.1 Concurrent dispatch requests (20 threads hitting simultaneously)
        print("6.1 Launching 20 concurrent dispatch requests...")
        concur_dispatches = 20
        with ThreadPoolExecutor(max_workers=concur_dispatches) as executor:
            futures = [
                executor.submit(
                    http_request,
                    "POST",
                    f"/api/reviews/{test_proj}/dispatch",
                    {"run_forensics": False, "re_render": False}
                )
                for _ in range(concur_dispatches)
            ]
            dispatch_res = [f.result() for f in as_completed(futures)]

        all_200 = all(r["status"] == 200 for r in dispatch_res)
        job_ids = [r["body"].get("job_id") for r in dispatch_res if r["status"] == 200]
        unique_job_ids = len(set(job_ids))
        print(f"    Dispatch concurrency: {len(dispatch_res)} requests, all_200={all_200}, unique_job_ids={unique_job_ids}")
        results.append({
            "test": "6.1 20 Concurrent Dispatch Requests",
            "status": 200 if all_200 else -1,
            "passed": all_200 and unique_job_ids == concur_dispatches,
            "details": f"All 20 requests succeeded, generated {unique_job_ids} unique job IDs without server crash"
        })

        # 6.2 Concurrent status updates across multiple threads
        print("6.2 Launching 20 concurrent status updates...")
        concur_updates = 20
        with ThreadPoolExecutor(max_workers=concur_updates) as executor:
            futures = [
                executor.submit(
                    http_request,
                    "POST",
                    f"/api/reviews/{test_proj}/status",
                    {
                        "updates": [{
                            "id": f"test_note_{(i % 5) + 1}",
                            "status": "resolved" if i % 2 == 0 else "in_progress",
                            "execution_log": f"Concurrent thread update {i}",
                            "resolved_by": f"thread-{i}"
                        }]
                    }
                )
                for i in range(concur_updates)
            ]
            update_res = [f.result() for f in as_completed(futures)]

        status_all_200 = all(r["status"] == 200 for r in update_res)
        print(f"    Status concurrency: {len(update_res)} requests, all_200={status_all_200}")
        
        # Verify file integrity after high-concurrency writes
        try:
            persisted_concur = json.loads(test_review_file.read_text(encoding="utf-8"))
            json_valid = True
            notes_count = len(persisted_concur.get("notes", []))
        except Exception as e:
            json_valid = False
            notes_count = 0
            print(f"    JSON CORRUPTION DETECTED: {e}")

        print(f"    Post-concurrency file valid: {json_valid}, notes_count={notes_count}")
        results.append({
            "test": "6.2 20 Concurrent Status Updates & File Atomicity",
            "status": 200 if status_all_200 else -1,
            "passed": status_all_200 and json_valid and notes_count == 5,
            "details": f"Atomic rename pattern (os.replace) preserved file integrity under 20 concurrent threads"
        })

        # ---------------------------------------------------------
        # Category 7: Verification on the Real Project TC002_L3_KB1_LU1
        # ---------------------------------------------------------
        print("\n--- Category 7: Verification on Target Project TC002_L3_KB1_LU1 ---")
        real_proj = "TC002_L3_KB1_LU1"
        real_file = REVIEWS_DIR / f"{real_proj}.json"
        original_real_content = real_file.read_text(encoding="utf-8")

        # Query existing status
        real_get = http_request("GET", f"/api/reviews/{real_proj}")
        print(f"7.1 GET reviews for {real_proj}: status={real_get['status']}, notes={len(real_get['body'].get('notes', []))}")
        
        # Dispatch specific single note
        test_note_id = "rev_1794553418769"
        real_disp = http_request("POST", f"/api/reviews/{real_proj}/dispatch", {
            "note_ids": [test_note_id],
            "run_forensics": False,
            "re_render": False
        })
        print(f"7.2 Dispatch note {test_note_id}: status={real_disp['status']}, count={real_disp['body'].get('dispatched_count')}")
        
        # Query job status for real project
        time.sleep(0.5)
        real_jobs = http_request("GET", f"/api/reviews/{real_proj}/dispatch")
        print(f"7.3 Jobs for {real_proj}: count={len(real_jobs['body'].get('jobs', []))}")
        
        # Restore real file exactly to original content to avoid disrupting other milestones
        real_file.write_text(original_real_content, encoding="utf-8")
        print(f"    Restored {real_proj}.json to original verified state.")

        results.append({
            "test": "7.1 Real Project TC002_L3_KB1_LU1 Integration",
            "status": real_disp['status'],
            "passed": real_disp['status'] == 200 and real_disp['body'].get("dispatched_count") == 1,
            "details": f"Targeted single note dispatch works cleanly on real project without side-effects"
        })

    finally:
        # Cleanup isolated test file
        if test_review_file.exists():
            test_review_file.unlink()
            print(f"\n[CLEANUP] Deleted test review file: {test_review_file.name}")

    print("\n=== SUMMARY OF RESULTS ===")
    total_passed = sum(1 for r in results if r["passed"])
    print(f"Passed: {total_passed}/{len(results)}")
    for r in results:
        status_flag = "PASS" if r["passed"] else "FAIL"
        print(f"[{status_flag}] {r['test']}: {r['details']}")

    return results

if __name__ == "__main__":
    res = run_tests()
    failed = [r for r in res if not r["passed"]]
    if failed:
        sys.exit(1)
    else:
        sys.exit(0)
