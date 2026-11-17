# Hardy–Berndt Sum Lab

An interactive notebook on a Hardy–Berndt-type sum S(c) and its pieces T₁(c), T₂(c). Theorem and question numbers refer to the unpublished research notes it accompanies.

Open `index.html` in a browser. Everything runs locally, with no build step.

- **Experiment 1:** exact values of S(c), T₁(c), T₂(c) for one c, checked against the theorems in the paper.
- **Experiment 2:** growth of 𝒮(c) = −S(c) compared with the proposed asymptotic (6.18), including the distribution of 𝒮(c)/c − (log c)/4.
- **Experiment 3:** numerical convergence of the proved summatory formulas.
- **Experiment 4:** prime denominators and the congruence 2^(p−1) ≡ 1 + p (mod p²).
- **Experiment 5:** partial sums of the Fourier series for S₂(c) (Theorem 6.10) against the exact value.
- **Experiment 6:** an exploratory follow-up to Question 6.13, not in either paper. It shows that the O(c) fluctuation of K(c) depends on c modulo small odd numbers (not powers of 2), and fits K(c) against a divisor-sum predictor F(c) built from c + 1 and c − 1.

`NOTE-question-6-13.md` records numerical evidence on Question 6.13 up to c = 20000.

## Reproducing the block statistics

```bash
cat scripts/engine.js scripts/block_stats.js > /tmp/hb.js && node /tmp/hb.js
```

On macOS without Node, run the same file with `osascript -l JavaScript /tmp/hb.js`. It takes about two minutes.
