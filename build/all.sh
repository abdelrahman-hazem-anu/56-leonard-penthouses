#!/bin/sh
# Makes the finished homes: sews the soft furnishings, bakes the light, packs everything for the web.
# usage: sh build/all.sh <blender program> <work folder> [atlas size] [light samples] [PH ids...]      (run it in the project folder)
set -e
unset PLAN PREVIEW SHAPES TOUCH # those are for running build_ph.py by itself; this script always makes finished homes
BLENDER=$1; WORK=$2; SIZE=${3:-1536}; SAMPLES=${4:-40}; [ $# -ge 4 ] && shift 4 || shift $#
IDS=${*:-PH60 PH59 PH58 PH57 PH56 PH55 PH54 PH53 PH52A PH52B}
PIECES="bedA bedB bedC bedD curtain0 curtain1 bench nest pad seat0 seat1 seat2 back0 back1 back2 toss0 toss1 toss2 lumbar arm0 arm1 armthrow outer0 outer1 panel0 panel1 barrel barrelp dback" # armthrow after the arms and seats that it lies on
run() { "$BLENDER" -b --factory-startup --python-exit-code 1 --python "$@"; } # stops this script when a step fails
mkdir -p "$WORK/new" "$WORK/final" "$WORK/site" public/homes
node build/dump-plans.mjs "$WORK"
[ -s public/photo/sky-morning.webp ] || node build/photos.mjs skies # the morning light in the rooms comes from this picture
[ -s public/data/film.bin ] || run build/film.py -- public/data/film.bin # the film that the page is developed on
MISSING=; for P in $PIECES; do { [ -s "$WORK/cloth/$P.npz" ] && [ ! build/fabric.py -nt "$WORK/cloth/$P.npz" ]; } || MISSING="$MISSING $P"; done # also those that an older fabric.py has sewn
[ -z "$MISSING" ] || run build/fabric.py -- "$WORK" $MISSING
for ID in $IDS; do
  run build/build_ph.py -- "$ID" "$WORK" "$WORK/new" "$SIZE" "$SAMPLES" 12
  if [ "$SAMPLES" -ge 20 ]; then export TOUCH=1; run build/build_ph.py -- "$ID" "$WORK" "$WORK/new" "$SIZE" "$SAMPLES" 12; unset TOUCH; fi # a second look: small panels that came out grainy get more samples
  for E in rooms.bin shell.bin plan.json; do mv "$WORK/new/$ID.$E" "$WORK/final/"; done # the old result stays until the new one is whole
done
node build/pack.mjs "$WORK/final" "$WORK/site" $IDS
node build/lightmaps.mjs "$WORK" "$WORK/site" $IDS
# the site changes only now that every home asked for is complete: copy everything next to it first, then swap
NEW=public/homes.new; mkdir -p "$NEW"
for ID in $IDS; do
  cp "$WORK/final/$ID.plan.json" "$WORK/site/$ID.rooms.mesh" "$WORK/site/$ID.shell.mesh" "$NEW/"
  for T in sunset morning night; do cp "$WORK/site/$ID.$T.light" "$WORK/site/$ID.$T.webp" "$WORK/site/$ID.$T.small.webp" "$NEW/"; done
done
for ID in $IDS; do mv -f "$NEW/$ID".* public/homes/; done
rmdir "$NEW"
