
import os
from backend.profiler import profile_dataset

# Sample dataset path
file_path = os.path.join(
    "backend",
    "sample_sales.csv"
)

# Run data profiling
result = profile_dataset(file_path)

# Display results
if result["success"]:
    print("\n===== PROJECT X DATA PROFILE =====")
    print("Total Rows:", result["total_rows"])
    print("Total Columns:", result["total_columns"])
    print("Duplicate Rows:", result["duplicate_rows"])

    print("\n===== COLUMN DETAILS =====")

    for column in result["columns"]:
        print("\nColumn:", column["column_name"])
        print("Data Type:", column["data_type"])
        print("Missing Values:", column["missing_values"])
        print("Unique Values:", column["unique_values"])
        print("Duplicate Values:", column["duplicate_values"])

else:
    print("Profiling Error:", result["error"])
