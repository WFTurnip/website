#!/bin/bash
set -e
echo "成果物を消去します．"
touch *
rm -f -- *~ *gf *pk *dvi *aux *l*g *ps *tfm *png *gif *pdf *ind *idx
touch *
echo "成果物を消去しました．"
