
import pandas as pd


def profile_dataset(file_path):
    """
    Analyze a dataset and return its basic data profile.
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

        column_profiles = []

        for column in dataframe.columns:
            column_profiles.append({
                "column_name": str(column),
                "data_type": str(dataframe[column].dtype),
                "missing_values": int(dataframe[column].isnull().sum()),
                "unique_values": int(dataframe[column].nunique()),
                "duplicate_values": int(
                    dataframe[column].duplicated().sum()
                )
            })

        return {
            "success": True,
            "total_rows": total_rows,
            "total_columns": total_columns,
            "duplicate_rows": int(dataframe.duplicated().sum()),
            "columns": column_profiles
        }

    except Exception as error:
        return {
            "success": False,
            "error": str(error)
        }
