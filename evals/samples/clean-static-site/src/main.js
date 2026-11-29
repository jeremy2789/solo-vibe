const hours = { weekdays: "7:00-18:00", saturday: "8:00-14:00" };
document.querySelector("#hours").textContent = `Mon-Fri ${hours.weekdays}, Sat ${hours.saturday}`;
