# Numerical evidence on Question 6.13

*Finite averages of a Hardy–Berndt sum*, draft of September 2026. Notation follows the paper: 𝒮(c) = −S(c).

## Summary

Up to c = 20000, the data do not support the pointwise formula (6.18),

  𝒮(c) = (c/4)(log c − log 2 + γ) + o(c).

They are consistent with the weaker estimate 𝒮(c) = (c log c)/4 + O(c).

## What was computed

Put K(c) := 𝒮(c)/c − (log c)/4. Formula (6.18) says K(c) → (γ − log 2)/4 ≈ **−0.0290**. By (6.20), the same statement is (1/c) Σ_d E(c,d) → 0.

| c range | mean of K(c) | sd of K(c) | min K (at c) | max K (at c) | mean of (1/c) Σ_d E(c,d) |
|---|---|---|---|---|---|
| 1000–2000 | −0.2633 | 0.113 | −0.556 (1513) | 0.126 (1889) | 0.234 |
| 4000–6000 | −0.2634 | 0.115 | −0.616 (5776) | 0.197 (4094) | 0.234 |
| 10000–11000 | −0.2635 | 0.117 | −0.645 (10396) | 0.077 (10559) | 0.234 |
| 19000–20000 | −0.2634 | 0.117 | −0.624 (19171) | 0.155 (19424) | 0.234 |

Powers of two: K(1024) = −0.391, K(2048) = −0.372, K(4096) = −0.615, K(8192) = −0.137, K(16384) = −0.146.

## Observations

1. **The mean does not move.** The block mean of K(c) is −0.2634 to four digits from c = 1000 to c = 20000. It shows no drift toward −0.0290.
2. **The spread does not shrink.** The standard deviation stays near 0.115, and individual values range over about [−0.65, 0.20]. So Σ_d E(c,d) appears to be of exact order c, with a mean of about 0.234c and fluctuations depending on the arithmetic of c.
3. **Where the fluctuation comes from.** Splitting 𝒮 = −T₁/2 − T₂/2 − δ, almost all of the fluctuation is in the T₂ part. The T₁ part has mean about −0.037, matching −(1/4 − 7ζ(3)/(4π²)) ≈ −0.0369 from Theorem 4.5, and is about 0 at primes.
4. **Conjecture 6.12 survives.** 𝒮(c) > 0 for every 4 ≤ c ≤ 6000, and in every block above. Since min K > −0.65 while (log c)/4 > 1.7 for c ≥ 1000, positivity is far from tight in this range.

## Possible reformulation of Question 6.13

- Is 𝒮(c) = (c log c)/4 + O(c)? This would already imply Conjecture 6.12 for large c.
- Does K(c) have a limiting distribution? Its mean appears to be about −0.2634. If so, the x² term in the summatory formula for Σ T₂(c), which needs the second-order term of U(x) in the T₂ note, should predict this constant.

## Method and checks

- S(c) = (T₁(c) + T₂(c))/2 + δ(c), using Theorem 4.1 for T₁ and Theorem 5.3 for T₂. Dedekind sums are computed by reciprocity in double precision.
- Against the literal double sum (1.3), in exact integer arithmetic, the formula agrees for every c ≤ 300 with maximum difference 6 × 10⁻¹³. It also gives S(3373) = −6000 exactly.
- The block statistics are unchanged by the final rounding step (c·S(c) ∈ ℤ), because the rounding error is far below the reported precision.
- Code: `scripts/engine.js` and `scripts/block_stats.js` in this repository. The interactive lab (`index.html`) reproduces the statistics for c ≤ 6000 in the browser.

## Follow-up: what the O(c) fluctuation depends on

Over 2000 ≤ c ≤ 6000, grouping K(c) by the residue of c modulo q gives:

| q | share of the variance of K(c) explained by c mod q |
|---|---|
| 2, 4, 8 | 0.0% |
| 3 | 24.9% |
| 5 | 19.6% |
| 7 | 11.0% |
| 9 | 32.4% |
| 15 | 46.2% |

So the fluctuation does not see the 2-part of c at all, but depends strongly on c modulo small odd numbers. Within each modulus, the mean of K(c) is highest when q | c + 1 and lowest when q | c − 1 (for q = 3: −0.183 at c ≡ 2, −0.309 at c ≡ 1, −0.299 at c ≡ 0).

An empirical predictor that matches this pattern is

F(c) = Σ_{d | c+1, d odd} φ(d)/d² − Σ_{d | c−1, d odd} φ(d)/d².

The least-squares fit is K(c) ≈ −0.2635 + 0.297·F(c), with correlation 0.706, so F(c) explains about half of the variance. Using only c + 1 already gives correlation 0.68, against 0.47 for c − 1 alone. Simpler variants (Σ 1/d or Σ 1/d² in place of φ(d)/d²) do slightly worse, at correlations 0.69 and 0.58.

This is a guess fitted to data, not a derivation. A plausible source is the Dedekind sums s(r, c) in Theorem 5.3, which are large when r/c is close to a fraction with small odd denominator. If that is right, it would also explain why K(c) does not settle to a constant: its value depends on the arithmetic of c ± 1, so it has a distribution rather than a limit.

These are numerical observations, not proofs.
