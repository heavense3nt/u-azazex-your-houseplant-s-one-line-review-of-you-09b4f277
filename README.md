# Your Houseplant's One-Line Review of You

A program that writes the one-line performance review a houseplant would
give its caretaker, in the plant's own voice, to `/output/entry.txt`.

## The line

> Q4 review: dragged to four windows, watered like an apology, then
> forgotten a fortnight. One yellow leaf is my warning; the next, my
> resignation.

The plant files its review like an employee review: dragged from window
to window chasing sunlight, watered in guilty bursts, then abandoned for
a fortnight — and the yellow leaf is not a symptom, it is the formal
warning before the resignation.

## Run

```sh
node main.ts
```

Node 22, standard library only. Deterministic: the line is a constant in
`main.ts`, so every run writes byte-identical output — one line, no
trailing newline.
