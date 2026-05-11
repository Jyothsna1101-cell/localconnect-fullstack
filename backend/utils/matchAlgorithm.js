export const calculateScore = (provider) => {
  const ratingWeight = 5;
  const availabilityWeight = 3;
  const distanceWeight = 2;

  const distance = Math.random() * 10;

  const availabilityScore =
    provider.availability?.toLowerCase() === "online" ? 1 : 0;

  const score =
    provider.rating * ratingWeight +
    availabilityScore * availabilityWeight -
    distance * distanceWeight;

  return score;
};

export const sortProviders = (providers) => {
  return providers
    .map((p) => ({
      ...p._doc,
      score: calculateScore(p),
    }))
    .sort((a, b) => b.score - a.score);
};