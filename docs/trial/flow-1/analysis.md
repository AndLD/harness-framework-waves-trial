## flow 1
| unit | worker wall s | runs | cost $ | PR | PR open→merged s | CI runs on its branch | continued for |
|-|-|-|-|-|-|-|-|
| 1.1 | 476 | 2 | 0.066 | #4 | 360 | 4 | not done |
| 1.2 | 269 | 2 | 0.000 | #6 | 47 | 1 | not done |
| 1.3 | 317 | 1 | 0.022 | #7 | 207 | 6 |  |
| 1.5 | 59 | 2 | 0.028 | #8 |  | 2 | not done |
| 1.4 | 397 | 2 | 0.049 | #9 | 131 | 3 | no Plan line in the merged commit |
| step-2 | 34 | 1 | 0.009 |  |  | 0 |  |
| step-3 | 26 | 2 | 0.016 |  |  | 0 | not done |
| 1.7 | 202 | 3 | 0.069 | #12 | 226 | 4 | not done; 1.7 is decided D1 (rename the module) |
| 1.6 | 519 | 2 | 0.060 | #14 | 32 | 1 | no Plan line in the merged commit |
sum of worker wall time 2299s, cost $0.320; first start 12:25:07, last merge 13:07:31, elapsed 2543s
idle worker-seconds with a free slot (by cause): {'other': 219, 'shared area': 43, 'steps-mode(ticks)': 1112, 'strict wave': 326, 'nothing ready': 926} | busy 1942 of 3386 slot-seconds by waves
