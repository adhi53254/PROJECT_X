
import pandas as pd


def discover_patterns(file_path):
    """
    Discover basic statistical patterns and relationships in a dataset.
    """

    try:
        if file_path.lower().endswith(".csv"):
            dataframe = pd.read_csv(file_path)

        elif file_path.lower().endswith(".xlsx"):
            dataframe = pd.read_excel(file_path)

        else:
            raise ValueError("Unsupported file format")

        patterns = {
            "success": True,
            "total_rows": len(dataframe),
            "total_columns": len(dataframe.columns),
            "numeric_analysis": {},
            "category_analysis": {},
            "correlations": {}
        }

        # Analyze numerical columns
        numeric_columns = dataframe.select_dtypes(
            include="number"
        ).columns

        for column in numeric_columns:
            series = dataframe[column].dropna()

            if len(series) == 0:
                continue

            patterns["numeric_analysis"][str(column)] = {
                "mean": round(float(series.mean()), 2),
                "minimum": float(series.min()),
                "maximum": float(series.max()),
                "standard_deviation": round(
                    float(series.std()), 2
                ) if len(series) > 1 else 0.0
            }

        # Analyze categorical columns
        categorical_columns = dataframe.select_dtypes(
            include=["object", "category", "string"]
        ).columns

        for column in categorical_columns:
            value_counts = dataframe[column].value_counts(
                dropna=False
            )

            patterns["category_analysis"][str(column)] = {
                "unique_categories": int(
                    dataframe[column].nunique(dropna=True)
                ),
                "distribution": {
                    str(key): int(value)
                    for key, value in value_counts.items()
                }
            }

        # Calculate numerical correlations
        if len(numeric_columns) >= 2:
            correlation_matrix = dataframe[
                numeric_columns
            ].corr()

            for column in correlation_matrix.columns:
                patterns["correlations"][str(column)] = {
                    str(other_column): round(
                        float(correlation_matrix.loc[column, other_column]),
                        3
                    )
                    for other_column in correlation_matrix.columns
                }

        return patterns

    except Exception:
        return {
            "success": False,
            "error": "Unable to discover dataset patterns."
        }
