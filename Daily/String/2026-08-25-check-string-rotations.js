// Problem: Check Whether One String Is a Rotation of Another

function areStringRotations(first, second) {
  return first.length === second.length &&
    (first + first).includes(second);
}

console.log(areStringRotations("waterbottle", "erbottlewat"));
