# Third-party notices

SOGTM Frame (`sogtm-frame`) is licensed under the [MIT licence](LICENSE), adapted and expanded for SoGTM Personal Unit Development from the open-source [motlab](https://github.com/staryone/motlab) engine (MIT licence). This file lists third-party code included in the repository along with its licence.

## Upstream motlab engine

Adapted from `staryone/motlab` under the MIT License (`LICENSE`).

## gl-transitions

The 11 scene transition shaders in `src/page/transitions.js` are copied from [gl-transitions](https://github.com/gl-transitions/gl-transitions) 1.43.0. Each shader's author is named next to it in that file. `SimpleZoom` is adjusted so it compiles cleanly in WebGL.

```text
MIT License

Copyright (c) 2017-present gl-transitions contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Installed, not copied

Downloaded when installing or running `sogtm-frame`, under their own licences:

- [Mediabunny](https://github.com/Vanilagy/mediabunny) (MPL-2.0), installed by `npm ci`. Writes MP4 containers and decodes video footage inside scene pages.
- Optional libraries loaded by scene templates when needed: three.js (MIT), p5.js (LGPL-2.1), GSAP, Anime.js (MIT), lottie-web (MIT), dotLottie (MIT), and Theatre.js core (Apache-2.0).
