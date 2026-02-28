"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.random = random;
function random(len) {
    let options = "yhrehiiejrihhfreuhh54555886";
    let length = options.length;
    let ans = "";
    for (let i = 0; i < len; i++) {
        ans += options[Math.floor(Math.random() * length)]; // Math.random() → returns a decimal between 0 and 1 (e.g., 0.123)
        // Math.floor() → converts it into an integer index
    }
    return ans;
}
//# sourceMappingURL=utils.js.map