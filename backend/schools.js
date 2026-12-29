const rows = [
  ["Green Valley International School", "Mumbai", "CBSE", "₹85,000", "Nursery - Class 12"],
  ["Bright Future Public School", "Pune", "ICSE", "₹70,000", "Class 1 - Class 10"],
  ["Sunrise Academy", "Delhi", "CBSE", "₹95,000", "Nursery - Class 12"],
  ["Riverdale High School", "Mumbai", "ICSE", "₹1,10,000", "Nursery - Class 10"],
  ["Little Oaks School", "Pune", "CBSE", "₹60,000", "Nursery - Class 8"],
  ["Heritage Public School", "Delhi", "ICSE", "₹80,000", "Class 1 - Class 12"],
];

module.exports = rows.map(([name, city, board, fees, classes], i) => ({
  id: i + 1, name, city, board, fees, classes, image: `/images/school${i + 1}.jpg`,
}));
