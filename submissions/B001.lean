namespace ThirdBet
theorem B001 (prov : Prop → Prop) (φ : Prop) (explode : prov False → prov φ) (h : ¬ prov φ) : ¬ prov False := by
  intro falseProvable
  exact h (explode falseProvable)
end ThirdBet
