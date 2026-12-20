
import os
from backend.pattern_discovery import discover_patterns

file_path = os.path.join(
    "backend",
    "sample_sales.csv"
)

result = discover_patterns(file_path)

if result["success"]:
    print("\n===== PROJECT X PATTERN DISCOVERY =====")

    print("Total Rows:", result["total_rows"])
    print("Total Columns:", result["total_columns"])

    print("\n===== NUMERICAL ANALYSIS =====")

    for column, details in result["numeric_analysis"].items():
        print("\nColumn:", column)
        print("Mean:", details["mean"])
        print("Minimum:", details["minimum"])
        print("Maximum:", details["maximum"])
        print("Standard Deviation:", details["standard_deviation"])

    print("\n===== CATEGORY DISTRIBUTION =====")

    for column, details in result["category_analysis"].items():
        print("\nColumn:", column)
        print("Unique Categories:", details["unique_categories"])
        print("Distribution:", details["distribution"])

    print("\n===== CORRELATION ANALYSIS =====")

    for column, correlations in result["correlations"].items():
        print("\nColumn:", column)

        for other_column, value in correlations.items():
            print(f"{other_column}: {value}")

else:
    print("Pattern Discovery Error:", result["error"])
