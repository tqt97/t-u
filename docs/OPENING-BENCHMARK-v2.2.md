# Opening benchmark — v2.2 final build

headless local lab; not physical hardware, not Lighthouse; other regression suites ran concurrently; no physical GPU/phone; elapsed includes Hero readiness and handoff; results not comparable to isolated run

| Cover | Desktop p95 RAF (ms) | Mobile p95 RAF (ms) | Desktop elapsed (ms) | Mobile elapsed (ms) |
|---|---:|---:|---:|---:|
| gatefold | 216.5 | 66.7 | 3220 | 3301 |
| ribbon | 116.5 | 50.2 | 3159 | 3091 |
| vellum | 83.3 | 50.8 | 3262 | 3213 |
| folio | 116.7 | 50.4 | 3178 | 3136 |
| envelope | 267 | 83.7 | 3143 | 3056 |
| heirloom | 133.3 | 33.3 | 3099 | 3210 |
| accordion | 183.5 | 50.2 | 3295 | 3136 |
| curtain | 33.9 | 17.3 | 3166 | 3189 |
| monogram | 116.5 | 33.9 | 3122 | 3212 |
| portrait | 41 | 17.3 | 3144 | 3078 |
| direct | — | — | 616 | 693 |

Configured animated duration: 2400 ms. Full elapsed includes opening timer, Hero load and handoff. Direct has no opening RAF samples. p95 is wall-clock RAF interval; 16.7ms is approx. 60Hz callback cadence, not GPU present. Many desktop and several mobile results exceed 34ms; smoothness target is not achieved on this lab. No claim of strict 60fps.
