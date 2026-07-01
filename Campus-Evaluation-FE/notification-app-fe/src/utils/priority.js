const typePriority = {
  Placement: 1,
  Result: 2,
  Event: 3,
};

export function sortByNotificationPriority(notifications) {
  return [...notifications].sort((first, second) => {
    const firstPriority = typePriority[first.notification_type] ?? 99;
    const secondPriority = typePriority[second.notification_type] ?? 99;

    if (firstPriority !== secondPriority) {
      return firstPriority - secondPriority;
    }

    return new Date(second.created_at) - new Date(first.created_at);
  });
}

export function getPriorityLabel(type) {
  return typePriority[type] ? `P${typePriority[type]}` : "P-";
}
