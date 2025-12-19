import axios from 'axios';

const randomUserAPI = async () => {
    const response = axios.get('https://randomuser.me/api/').then(r => r.data);
    return response;
}

export async function getRandomUser() {
    return randomUserAPI();
}

