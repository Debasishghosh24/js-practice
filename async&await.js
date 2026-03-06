const fetchData = () => {
    return "Data Received";
}

const fetchDataAsync = async () => {
    const data = await fetchData();
    console.log(data);
}

fetchDataAsync();