var birth_year = prompt("Enter the year");
var current_year = prompt("Enter current year");
var age_years = current_year - birth_year
var age_months = (current_year - birth_year) * 12
var age_days = (current_year - birth_year) * 365
var age_weeks = (current_year - birth_year) * 48

console.log("Age in years: ", age_years);
console.log("Age in months: ", age_months);
console.log("Age in weeks: ", age_weeks);
console.log("Age in days: ", age_days);
