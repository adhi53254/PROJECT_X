
import pandas as pd


def analyze_data_quality(file_path):
    """
    Analyze dataset quality and identify common data issues.
    """

    try:
        if file_path.lower().endswith(".csv"):
            dataframe = pd.read_csv(file_path)

        elif file_path.lower().endswith(".xlsx"):
            dataframe = pd.read_excel(file_path)

        else:
            raise ValueError("Unsupported file format")

        total_rows = len(dataframe)
        total_columns = len(dataframe.columns)
        total_cells = total_rows * total_columns

        missing_values = int(dataframe.isnull().sum().sum())
        duplicate_rows = int(dataframe.duplicated().sum())

        missing_percentage = (
            (missing_values / total_cells) * 100
            if total_cells > 0 else 0
        )

        duplicate_percentage = (
            (duplicate_rows / total_rows) * 100
            if total_rows > 0 else 0
        )

        # Calculate a basic quality score
        quality_score = max(
            0,
            round(100 - missing_percentage - duplicate_percentage, 2)
        )

        # Column-level quality details
        column_issues = []

        for column in dataframe.columns:
            missing = int(dataframe[column].isnull().sum())
            duplicates = int(dataframe[column].duplicated().sum())

            issues = []

            if missing > 0:
                issues.append("Missing values detected")

            if duplicates > 0:
                issues.append("Repeated values detected")

            column_issues.append({
                "column_name": str(column),
                "missing_values": missing,
                "repeated_values": duplicates,
                "issues": issues
            })

        return {
            "success": True,
            "total_rows": total_rows,
            "total_columns": total_columns,
            "missing_values": missing_values,
            "duplicate_rows": duplicate_rows,
            "missing_percentage": round(missing_percentage, 2),
            "duplicate_percentage": round(duplicate_percentage, 2),
            "quality_score": quality_score,
            "column_issues": column_issues
        }

    except Exception:
        return {
            "success": False,
            "error": "Unable to analyze dataset quality."
        }
