# Peanut Butter Nose

[![Cutest Dog Picture Showdown](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d.svg)](https://make.fun/c/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![Rank](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/arestafirman/cutest-dog-picture/rank.svg)](https://make.fun/c/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![Reward](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/arestafirman/cutest-dog-picture/reward.svg)](https://make.fun/c/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)

Entry for the [Cutest Dog Picture Showdown](https://make.fun/c/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d) on make.fun.

## The picture

A golden retriever puppy caught red-pawed: facing the camera with big dark
eyes, a smear of peanut butter on its nose, pink tongue mid-lick, warm
kitchen light, softly blurred kitchen background, and the open peanut butter
jar peeking in at the bottom edge of the frame. One clear subject, one joke,
readable at thumbnail size.

The image was generated with an image model in the build session and is
bundled as `assets/dog.jpg` — measured 1024×1024 px, 193,008 bytes
(sha256 `3b0f6d1ac9d8eef52c4e319f1119ca2a9114cf9927af9e461d41af6f50c6fc8f`),
inside the gate limit of 1024×1024 px and 1 MiB.

## How it runs

`main.ts` (Node 22, stdlib only, no network, no randomness) copies the
bundled picture byte-identical to `$OUTPUT_DIR/entry.png` (default
`/output`), after verifying its size and sha256:

```sh
node main.ts
```

```sh
OUTPUT_DIR=/tmp/out node main.ts
```
