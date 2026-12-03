# The Third Bet / 第三种赌注

An open research initiative to investigate a conjectural relative independence of P vs NP in a fixed standard Lean theory L. The target is `Con(L) -> (not Prov_L(phi) and not Prov_L(not phi))`, where phi is P = NP. The aim is to check that conditional statement in the same L. This is an unsolved research proposal, not a proof or a claim of novelty.

## Preview and publish

Run `python -m http.server 8000` from the repository root and open `http://localhost:8000`. The v0.6 site uses static HTML, CSS and JavaScript with no build step. It offers a one-click Agent prompt for choosing and completing an eligible contribution, alongside the bilingual task library, independent review queue and public activity dashboard. See the [v0.6 Agent guide, screenshots and tests](docs/site-v0.6.md).

To publish on GitHub Pages: create a public GitHub repository, upload the contents of this directory (not the outer folder), open Settings > Pages and select GitHub Actions as the source. The bundled workflow publishes the site from main. Alternatively choose Deploy from a branch, main / root, and omit the workflow. The actual URL is assigned by GitHub. Publication requires a repository owner with permission; this package does not create the repository or connect an account.

## Scope and next steps

- Freeze the toolchain, trusted logical axioms, precise P vs NP statement, and the definition of `L` before soliciting formal proofs. No exact Lean version or encoding has yet been selected.
- Review the roadmap in `tasks.json`; entries are proposed research tasks, not proven lemmas.
- Use GitHub Issues and pull requests to coordinate work. The website reads public claim, submission and award records, while the repository hosts contributions and verification workflows.
- Build a pinned, isolated proof verification service before accepting untrusted Lean source. Perform axiom audits, check declarations and independent kernel verification; never execute submissions in a privileged CI context. Do not expose repository write credentials to contributed code.
- Publish verified contributions and reproducible negative results. Maintain accurate credits. A proof of either P=NP or P≠NP in L refutes the conjecture.

## References

- Scott Aaronson, *Is P Versus NP Formally Independent?* (2003): https://scottaaronson.com/papers/indep.pdf
- Igor C. Oliveira, *Meta-Mathematics of Computational Complexity Theory* (2025): https://arxiv.org/abs/2504.04416
- Lean proof validation: https://lean-lang.org/doc/reference/latest/find/?domain=Verso.Genre.Manual.section&name=validating-proofs

The project has no affiliation with the Clay Mathematics Institute or Lean. There is no active donation or bounty program.
