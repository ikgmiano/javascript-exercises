const findTheOldest = function(people) {
  return people.reduce((prev, curr) => {
    const oldestAge = (prev.yearOfDeath ? prev.yearOfDeath : new Date().getFullYear()) - prev.yearOfBirth;
    const currAge = (curr.yearOfDeath ? curr.yearOfDeath : new Date().getFullYear()) - curr.yearOfBirth;

    return oldestAge >= currAge ? prev : curr;
  });
};

// Do not edit below this line
module.exports = findTheOldest;
