namespace ThirdBet
theorem B002 (p n cpos cneg : Prop) (hp : cpos ↔ ¬ n) (hn : cneg ↔ ¬ p) : (cpos ∧ cneg) ↔ (¬ p ∧ ¬ n) := by
  constructor
  · intro consistent
    exact ⟨hn.mp consistent.2, hp.mp consistent.1⟩
  · intro unprovable
    exact ⟨hp.mpr unprovable.2, hn.mpr unprovable.1⟩
end ThirdBet
