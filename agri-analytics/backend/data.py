# Tamil Nadu District Agricultural Data
TAMIL_NADU_DATA = {
    "Coimbatore": {
        "soil_type": "Red Loamy",
        "avg_rainfall": "650 mm",
        "avg_temperature": "22-34°C",
        "recommended_crops": [
            {"crop": "Maize", "expected_yield": "6.5 tons/hectare"},
            {"crop": "Cotton", "expected_yield": "4.2 tons/hectare"},
            {"crop": "Sugarcane", "expected_yield": "60 tons/hectare"}
        ]
    },
    "Thanjavur": {
        "soil_type": "Alluvial Black",
        "avg_rainfall": "1150 mm",
        "avg_temperature": "25-35°C",
        "recommended_crops": [
            {"crop": "Rice", "expected_yield": "5.8 tons/hectare"},
            {"crop": "Sugarcane", "expected_yield": "65 tons/hectare"},
            {"crop": "Turmeric", "expected_yield": "20 tons/hectare"}
        ]
    },
    "Madurai": {
        "soil_type": "Red Sandy Loam",
        "avg_rainfall": "750 mm",
        "avg_temperature": "24-36°C",
        "recommended_crops": [
            {"crop": "Cotton", "expected_yield": "4.5 tons/hectare"},
            {"crop": "Groundnut", "expected_yield": "2.8 tons/hectare"},
            {"crop": "Maize", "expected_yield": "5.5 tons/hectare"}
        ]
    },
    "Salem": {
        "soil_type": "Red Laterite",
        "avg_rainfall": "850 mm",
        "avg_temperature": "21-33°C",
        "recommended_crops": [
            {"crop": "Sugarcane", "expected_yield": "55 tons/hectare"},
            {"crop": "Tamarind", "expected_yield": "3.5 tons/hectare"},
            {"crop": "Mango", "expected_yield": "12 tons/hectare"}
        ]
    },
    "Tirunelveli": {
        "soil_type": "Red Silt Loam",
        "avg_rainfall": "950 mm",
        "avg_temperature": "23-34°C",
        "recommended_crops": [
            {"crop": "Banana", "expected_yield": "45 tons/hectare"},
            {"crop": "Coconut", "expected_yield": "8000 nuts/hectare"},
            {"crop": "Cashew", "expected_yield": "2.5 tons/hectare"}
        ]
    },
    "Chengalpattu": {
        "soil_type": "Laterite Brown",
        "avg_rainfall": "1250 mm",
        "avg_temperature": "24-35°C",
        "recommended_crops": [
            {"crop": "Rice", "expected_yield": "5.5 tons/hectare"},
            {"crop": "Sugarcane", "expected_yield": "58 tons/hectare"},
            {"crop": "Groundnut", "expected_yield": "2.6 tons/hectare"}
        ]
    },
    "Erode": {
        "soil_type": "Red Laterite",
        "avg_rainfall": "650 mm",
        "avg_temperature": "20-32°C",
        "recommended_crops": [
            {"crop": "Maize", "expected_yield": "6.2 tons/hectare"},
            {"crop": "Cotton", "expected_yield": "4.0 tons/hectare"},
            {"crop": "Sugarcane", "expected_yield": "52 tons/hectare"}
        ]
    },
    "Virudhunagar": {
        "soil_type": "Sandy Brown",
        "avg_rainfall": "600 mm",
        "avg_temperature": "24-35°C",
        "recommended_crops": [
            {"crop": "Cotton", "expected_yield": "4.3 tons/hectare"},
            {"crop": "Groundnut", "expected_yield": "2.9 tons/hectare"},
            {"crop": "Millet", "expected_yield": "2.0 tons/hectare"}
        ]
    }
}

def get_district_data(district_name: str):
    """
    Get agricultural data for a specific district.
    Case-insensitive search.
    """
    for district_key, data in TAMIL_NADU_DATA.items():
        if district_key.lower() == district_name.lower():
            return {
                "district": district_key,
                **data
            }
    return None
