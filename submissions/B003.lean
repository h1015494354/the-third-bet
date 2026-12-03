namespace ThirdBet
theorem B003 (p np r nr : Prop) (hp : p → r) (hn : np → nr) (hr : ¬ r) (hnr : ¬ nr) : ¬ p ∧ ¬ np := by
  constructor
  · intro positive
    exact hr (hp positive)
  · intro negative
    exact hnr (hn negative)
end ThirdBet
