export function getPoseFeedback(status) {
  if (status === 'correct') return 'Pose looks correct';
  return 'Adjust your posture and try again';
}
