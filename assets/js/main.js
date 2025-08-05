const apiKey = "8921539224fb0eb50f137c35ab436490";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const input = document.querySelector(".search .search-input");
const searchBtn = document.querySelector(".search .search-btn");
const weatherInfo = document.querySelector(".weather-info");
const weatherIcon = document.querySelector(".weather-icon");

// Ẩn info ban đầu
weatherInfo.style.display = "none";

async function checkWeather(city) {
  try {
    // Hiện tạm icon loading nếu bạn có ảnh
    weatherIcon.src = "./assets/Images/loading-gif.webp";

    const res = await fetch(apiUrl + city + `&appid=${apiKey}`);
    const data = await res.json();

    if (data.cod === "404") {
      weatherInfo.style.display = "none";
      swal("Lỗi", "Không tìm thấy thành phố.", "error");
      return;
    }

    // Cập nhật DOM
    document.querySelector(".weather-city").innerText = data.name;
    document.querySelector(".weather-temp").innerText =
      Math.round(data.main.temp) + "°C";
    document.querySelector(".weather-humidity").innerText =
      data.main.humidity + "%";
    document.querySelector(".weather-wind").innerText =
      data.wind.speed + " km/h";

    // Cập nhật icon theo trạng thái
    switch (data.weather[0].main) {
      case "Clouds":
        weatherIcon.src = "./assets/Images/clouds.png";
        break;
      case "Clear":
        weatherIcon.src = "./assets/Images/clear.png";
        break;
      case "Rain":
        weatherIcon.src = "./assets/Images/rain.png";
        break;
      case "Drizzle":
        weatherIcon.src = "./assets/Images/drizzle.png";
        break;
      case "Mist":
      case "Haze":
      case "Fog":
        weatherIcon.src = "./assets/Images/mist.png";
        break;
      case "Snow":
        weatherIcon.src = "./assets/Images/snow.png";
        break;
      case "Thunderstorm":
        weatherIcon.src = "./assets/Images/storm.png";
        break;
      default:
        weatherIcon.src = "./assets/Images/clouds.png";
        break;
    }

    weatherInfo.style.display = "block";
  } catch (error) {
    weatherInfo.style.display = "none";
    swal("Lỗi", "Đã xảy ra lỗi. Vui lòng thử lại sau.", "error");
    console.error(error);
  }
}

// Bắt sự kiện khi click nút tìm
searchBtn.addEventListener("click", () => {
  const city = input.value.trim();
  if (city !== "") {
    checkWeather(city);
  } else {
    swal("Cảnh báo", "Vui lòng nhập tên thành phố.", "warning");
  }
});

// Enter để tìm kiếm
input.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});
