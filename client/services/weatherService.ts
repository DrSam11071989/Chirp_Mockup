interface WeatherData {
  location: {
    name: string;
    region: string;
    country: string;
    lat: number;
    lon: number;
  };
  current: {
    temp_c: number;
    temp_f: number;
    condition: {
      text: string;
      icon: string;
      code: number;
    };
    wind_mph: number;
    wind_kph: number;
    wind_dir: string;
    pressure_mb: number;
    pressure_in: number;
    precip_mm: number;
    precip_in: number;
    humidity: number;
    cloud: number;
    feelslike_c: number;
    feelslike_f: number;
    uv: number;
    vis_km: number;
    vis_miles: number;
    gust_mph: number;
    gust_kph: number;
  };
  forecast: {
    forecastday: Array<{
      date: string;
      date_epoch: number;
      day: {
        maxtemp_c: number;
        maxtemp_f: number;
        mintemp_c: number;
        mintemp_f: number;
        avgtemp_c: number;
        avgtemp_f: number;
        maxwind_mph: number;
        maxwind_kph: number;
        totalprecip_mm: number;
        totalprecip_in: number;
        totalsnow_cm: number;
        avgvis_km: number;
        avgvis_miles: number;
        avghumidity: number;
        daily_will_it_rain: number;
        daily_chance_of_rain: number;
        daily_will_it_snow: number;
        daily_chance_of_snow: number;
        condition: {
          text: string;
          icon: string;
          code: number;
        };
        uv: number;
      };
      astro: {
        sunrise: string;
        sunset: string;
        moonrise: string;
        moonset: string;
        moon_phase: string;
        moon_illumination: string;
      };
      hour: Array<{
        time_epoch: number;
        time: string;
        temp_c: number;
        temp_f: number;
        is_day: number;
        condition: {
          text: string;
          icon: string;
          code: number;
        };
        wind_mph: number;
        wind_kph: number;
        wind_dir: string;
        pressure_mb: number;
        pressure_in: number;
        precip_mm: number;
        precip_in: number;
        humidity: number;
        cloud: number;
        feelslike_c: number;
        feelslike_f: number;
        windchill_c: number;
        windchill_f: number;
        heatindex_c: number;
        heatindex_f: number;
        dewpoint_c: number;
        dewpoint_f: number;
        will_it_rain: number;
        chance_of_rain: number;
        will_it_snow: number;
        chance_of_snow: number;
        vis_km: number;
        vis_miles: number;
        gust_mph: number;
        gust_kph: number;
        uv: number;
      }>;
    }>;
  };
}

interface WeatherAlert {
  headline: string;
  msgtype: string;
  severity: string;
  urgency: string;
  areas: string;
  category: string;
  certainty: string;
  event: string;
  note: string;
  effective: string;
  expires: string;
  desc: string;
  instruction: string;
}

interface ClubWeatherImpact {
  activity: string;
  impact: "positive" | "negative" | "neutral";
  severity: "low" | "medium" | "high";
  recommendation: string;
  confidence: number;
}

interface WeatherPrediction {
  date: string;
  summary: string;
  temperature: {
    high: number;
    low: number;
  };
  precipitation: {
    chance: number;
    amount: number;
  };
  wind: {
    speed: number;
    direction: string;
  };
  suitability: {
    golf: number;
    tennis: number;
    outdoor_dining: number;
    swimming: number;
    events: number;
  };
  clubImpacts: ClubWeatherImpact[];
}

class WeatherService {
  private apiKey: string;
  private baseUrl: string;
  private clubLocation: { lat: number; lon: number };

  constructor() {
    // Using a mock API key - in production, this should be from environment variables
    this.apiKey = "your-weather-api-key";
    this.baseUrl = "https://api.weatherapi.com/v1";
    // Default to a premium golf club location (Augusta, GA)
    this.clubLocation = { lat: 33.4734, lon: -82.0105 };
  }

  async getCurrentWeather(): Promise<WeatherData> {
    try {
      // In production, make actual API call to WeatherAPI
      // const response = await fetch(`${this.baseUrl}/current.json?key=${this.apiKey}&q=${this.clubLocation.lat},${this.clubLocation.lon}&aqi=yes`);
      // const data = await response.json();
      // return data;

      // Mock data for demo purposes
      return this.getMockWeatherData();
    } catch (error) {
      console.error("Error fetching weather data:", error);
      return this.getMockWeatherData();
    }
  }

  async getWeatherForecast(days: number = 7): Promise<WeatherData> {
    try {
      // In production, make actual API call to WeatherAPI
      // const response = await fetch(`${this.baseUrl}/forecast.json?key=${this.apiKey}&q=${this.clubLocation.lat},${this.clubLocation.lon}&days=${days}&aqi=yes&alerts=yes`);
      // const data = await response.json();
      // return data;

      // Mock data for demo purposes
      return this.getMockForecastData(days);
    } catch (error) {
      console.error("Error fetching weather forecast:", error);
      return this.getMockForecastData(days);
    }
  }

  async getWeatherPredictions(): Promise<WeatherPrediction[]> {
    const forecastData = await this.getWeatherForecast(7);
    
    return forecastData.forecast.forecastday.map(day => {
      const clubImpacts = this.analyzeClubImpacts(day);
      
      return {
        date: day.date,
        summary: day.day.condition.text,
        temperature: {
          high: Math.round(day.day.maxtemp_f),
          low: Math.round(day.day.mintemp_f)
        },
        precipitation: {
          chance: day.day.daily_chance_of_rain,
          amount: day.day.totalprecip_in
        },
        wind: {
          speed: day.day.maxwind_mph,
          direction: "Variable" // Simplified for demo
        },
        suitability: {
          golf: this.calculateGolfSuitability(day),
          tennis: this.calculateTennisSuitability(day),
          outdoor_dining: this.calculateDiningSuitability(day),
          swimming: this.calculateSwimmingSuitability(day),
          events: this.calculateEventSuitability(day)
        },
        clubImpacts
      };
    });
  }

  private analyzeClubImpacts(day: any): ClubWeatherImpact[] {
    const impacts: ClubWeatherImpact[] = [];
    
    // Golf impact analysis
    if (day.day.daily_chance_of_rain > 70) {
      impacts.push({
        activity: "Golf",
        impact: "negative",
        severity: "high",
        recommendation: "Consider indoor simulators or postpone tournaments. Offer clubhouse activities.",
        confidence: 85
      });
    } else if (day.day.maxtemp_f > 85 && day.day.avghumidity > 80) {
      impacts.push({
        activity: "Golf",
        impact: "negative",
        severity: "medium",
        recommendation: "Provide extra hydration stations and early morning tee times.",
        confidence: 75
      });
    } else if (day.day.maxtemp_f >= 70 && day.day.maxtemp_f <= 80 && day.day.daily_chance_of_rain < 30) {
      impacts.push({
        activity: "Golf",
        impact: "positive",
        severity: "low",
        recommendation: "Perfect conditions for tournaments and premium experiences.",
        confidence: 90
      });
    }

    // Dining impact analysis
    if (day.day.maxwind_mph > 25) {
      impacts.push({
        activity: "Outdoor Dining",
        impact: "negative",
        severity: "medium",
        recommendation: "Secure outdoor furniture and consider indoor dining promotions.",
        confidence: 80
      });
    } else if (day.day.maxtemp_f >= 65 && day.day.maxtemp_f <= 78 && day.day.daily_chance_of_rain < 20) {
      impacts.push({
        activity: "Outdoor Dining",
        impact: "positive",
        severity: "low",
        recommendation: "Perfect for patio dining and outdoor events. Consider special outdoor menus.",
        confidence: 88
      });
    }

    // Event planning impact
    if (day.day.daily_chance_of_rain > 50) {
      impacts.push({
        activity: "Events",
        impact: "negative",
        severity: "medium",
        recommendation: "Prepare backup indoor venues and tent rentals. Send weather updates to guests.",
        confidence: 82
      });
    }

    return impacts;
  }

  private calculateGolfSuitability(day: any): number {
    let score = 100;
    
    // Temperature factors
    if (day.day.maxtemp_f < 50 || day.day.maxtemp_f > 95) score -= 30;
    else if (day.day.maxtemp_f < 60 || day.day.maxtemp_f > 85) score -= 15;
    
    // Precipitation
    score -= day.day.daily_chance_of_rain * 0.8;
    
    // Wind
    if (day.day.maxwind_mph > 20) score -= 20;
    else if (day.day.maxwind_mph > 15) score -= 10;
    
    return Math.max(0, Math.min(100, Math.round(score)));
  }

  private calculateTennisSuitability(day: any): number {
    let score = 100;
    
    // Temperature factors
    if (day.day.maxtemp_f < 45 || day.day.maxtemp_f > 90) score -= 25;
    else if (day.day.maxtemp_f < 55 || day.day.maxtemp_f > 80) score -= 10;
    
    // Precipitation
    score -= day.day.daily_chance_of_rain * 0.9;
    
    // Wind (less impact than golf)
    if (day.day.maxwind_mph > 25) score -= 15;
    
    return Math.max(0, Math.min(100, Math.round(score)));
  }

  private calculateDiningSuitability(day: any): number {
    let score = 100;
    
    // Temperature factors (broader range acceptable)
    if (day.day.maxtemp_f < 40 || day.day.maxtemp_f > 95) score -= 20;
    else if (day.day.maxtemp_f < 50 || day.day.maxtemp_f > 85) score -= 10;
    
    // Precipitation (moderate impact)
    score -= day.day.daily_chance_of_rain * 0.6;
    
    // Wind
    if (day.day.maxwind_mph > 30) score -= 20;
    else if (day.day.maxwind_mph > 20) score -= 10;
    
    return Math.max(0, Math.min(100, Math.round(score)));
  }

  private calculateSwimmingSuitability(day: any): number {
    let score = 100;
    
    // Temperature factors
    if (day.day.maxtemp_f < 70) score -= 40;
    else if (day.day.maxtemp_f < 75) score -= 20;
    
    // Precipitation
    score -= day.day.daily_chance_of_rain * 0.7;
    
    // UV factor (positive for swimming)
    if (day.day.uv > 6) score += 10;
    
    return Math.max(0, Math.min(100, Math.round(score)));
  }

  private calculateEventSuitability(day: any): number {
    let score = 100;
    
    // Temperature factors
    if (day.day.maxtemp_f < 50 || day.day.maxtemp_f > 90) score -= 25;
    else if (day.day.maxtemp_f < 60 || day.day.maxtemp_f > 85) score -= 10;
    
    // Precipitation (high impact for events)
    score -= day.day.daily_chance_of_rain * 1.0;
    
    // Wind
    if (day.day.maxwind_mph > 25) score -= 20;
    
    return Math.max(0, Math.min(100, Math.round(score)));
  }

  private getMockWeatherData(): WeatherData {
    return {
      location: {
        name: "Augusta",
        region: "Georgia",
        country: "United States",
        lat: 33.47,
        lon: -82.01
      },
      current: {
        temp_c: 24,
        temp_f: 75,
        condition: {
          text: "Partly cloudy",
          icon: "//cdn.weatherapi.com/weather/64x64/day/116.png",
          code: 1003
        },
        wind_mph: 8.1,
        wind_kph: 13.0,
        wind_dir: "SW",
        pressure_mb: 1018.0,
        pressure_in: 30.06,
        precip_mm: 0.0,
        precip_in: 0.0,
        humidity: 65,
        cloud: 25,
        feelslike_c: 26,
        feelslike_f: 78,
        uv: 6.0,
        vis_km: 16.0,
        vis_miles: 9.0,
        gust_mph: 12.5,
        gust_kph: 20.2
      },
      forecast: {
        forecastday: []
      }
    };
  }

  private getMockForecastData(days: number): WeatherData {
    const forecastDays = [];
    const today = new Date();
    
    for (let i = 0; i < days; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      // Generate varied weather conditions for demo
      const conditions = [
        { text: "Sunny", code: 1000, rain: 5 },
        { text: "Partly cloudy", code: 1003, rain: 15 },
        { text: "Cloudy", code: 1006, rain: 25 },
        { text: "Light rain", code: 1183, rain: 70 },
        { text: "Moderate rain", code: 1186, rain: 85 },
        { text: "Overcast", code: 1009, rain: 35 }
      ];
      
      const condition = conditions[i % conditions.length];
      const baseTemp = 75 + (Math.random() - 0.5) * 20; // Vary around 75°F
      
      forecastDays.push({
        date: date.toISOString().split('T')[0],
        date_epoch: Math.floor(date.getTime() / 1000),
        day: {
          maxtemp_c: Math.round((baseTemp + 5 - 32) * 5/9),
          maxtemp_f: Math.round(baseTemp + 5),
          mintemp_c: Math.round((baseTemp - 10 - 32) * 5/9),
          mintemp_f: Math.round(baseTemp - 10),
          avgtemp_c: Math.round((baseTemp - 32) * 5/9),
          avgtemp_f: Math.round(baseTemp),
          maxwind_mph: 5 + Math.random() * 20,
          maxwind_kph: (5 + Math.random() * 20) * 1.6,
          totalprecip_mm: condition.rain > 50 ? Math.random() * 25 : Math.random() * 5,
          totalprecip_in: condition.rain > 50 ? Math.random() * 1 : Math.random() * 0.2,
          totalsnow_cm: 0,
          avgvis_km: 15 - (condition.rain * 0.1),
          avgvis_miles: 9 - (condition.rain * 0.06),
          avghumidity: 50 + Math.random() * 40,
          daily_will_it_rain: condition.rain > 50 ? 1 : 0,
          daily_chance_of_rain: condition.rain,
          daily_will_it_snow: 0,
          daily_chance_of_snow: 0,
          condition: {
            text: condition.text,
            icon: `//cdn.weatherapi.com/weather/64x64/day/${condition.code}.png`,
            code: condition.code
          },
          uv: Math.max(1, 8 - (condition.rain * 0.08))
        },
        astro: {
          sunrise: "06:30 AM",
          sunset: "07:45 PM",
          moonrise: "09:15 PM",
          moonset: "06:45 AM",
          moon_phase: "Waxing Crescent",
          moon_illumination: "25"
        },
        hour: [] // Simplified for demo
      });
    }
    
    return {
      ...this.getMockWeatherData(),
      forecast: {
        forecastday: forecastDays
      }
    };
  }
}

export default new WeatherService();
export type { WeatherData, WeatherPrediction, ClubWeatherImpact };
