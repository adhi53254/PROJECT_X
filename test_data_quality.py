
import os
from backend.data_quality import analyze_data_quality

file_path = os.path.join(
    "backend",
    "sample_sales.csv"
)

result = analyze_data_quality(file_path)

if result["success"]:
    print("\n===== PROJECT X DATA QUALITY REPORT =====")

    print("Total Rows:", result["total_rows"])
    print("Total Columns:", result["total_columns"])

    print("\n===== QUALITY METRICS =====")

    print("Missing Values:", result["missing_values"])
    print("Duplicate Rows:", result["duplicate_rows"])

    print("Missing Percentage:", result["missing_percentage"], "%")
    print("Duplicate Percentage:", result["duplicate_percentage"], "%")

    print("\nDATA QUALITY SCORE:", result["quality_score"], "/ 100")

    print("\n===== COLUMN QUALITY DETAILS =====")

    for column in result["column_issues"]:
        print("\nColumn:", column["column_name"])
        print("Missing:", column["missing_values"])
        print("Repeated:", column["repeated_values"])
        print("Issues:", column["issues"])

else:
    print("Quality Analysis Error:", result["error"])
