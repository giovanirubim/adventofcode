const input = `
57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`;

const vals = input.trim().split('\n').map(Number);
const freq = {};
for (const val of vals) {
	if (!freq[val]) freq[val] = 0;
	freq[val] += 1;
}
const entries = Object.entries(freq);
entries.sort((a, b) => b[1] - a[1]);
console.log(entries.slice(0, 3).reduce((res, entry) => res * entry[0], 1));
console.log(entries.slice(-3).reduce((res, entry) => res * entry[0], 1));
