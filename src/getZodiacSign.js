import zodiacData from "./zodiacData.json";

export function getZodiacSign(dateString) {
  const date = new Date(dateString);
  const month = date.getMonth() + 1;
  const day = date.getDate();

  for (let sign of zodiacData.zodiacSigns) {
    if (sign.startMonth === sign.endMonth) {
      if (
        month === sign.startMonth &&
        day >= sign.startDay &&
        day <= sign.endDay
      ) {
        return sign;
      }
    } else {
      if (
        (month === sign.startMonth && day >= sign.startDay) ||
        (month === sign.endMonth && day <= sign.endDay)
      ) {
        return sign;
      }
    }
  }
  return null;
}
