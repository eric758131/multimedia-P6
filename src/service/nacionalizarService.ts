import axios, { AxiosResponse } from "axios";

export interface CountryPrediction {
  country_id: string;
  probability: number;
}

export interface Model {
  name: string;
  count: number;
  countries: CountryPrediction[];
}

const API_URL = "https://api.nationalize.io";

export const fetchModels = async (name: string): Promise<Model | null> => {
  try {
    const response: AxiosResponse<any> = await axios.get(API_URL, {
      params: { name }
    });

    return {
      name: response.data.name,
      count: response.data.count,
      countries: response.data.country.map((c: any) => ({
        country_id: c.country_id,
        probability: c.probability
      }))
    };
  } catch (error) {
    console.error("Error fetching data", error);
    return null;
  }
};
