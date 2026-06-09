// 필요한 정보만 가져올 경우
export interface userType{
    id: number;
    username: string;
    name: string;
    email: string;
    phone: string;
    website: string;
}

// 모두 가져올 경우
export interface userAllType{
    "id": number,
    "name": string,
    "username": string,
    "email": string,
    "address": {
      "street": string,
      "suite": string,
      "city": string,
      "zipcode": string,
      "geo": {
        "lat": string,
        "lng": string
      }
    },
    "phone": string,
    "website": string,
    "company": {
      "name": string,
      "catchPhrase": string,
      "bs": string
    }
}