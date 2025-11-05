
import csv
import json
import uuid

# --- Configuration ---
# The path to your input CSV file.
# The script assumes the CSV has a header row with the following columns:
# name, chain_name, sub_category, dma, city, state_name, foot_traffic, date_opened, date_closed
CSV_FILE_PATH = 'data.csv'

# The path to the output JSON file that the application will use.
JSON_OUTPUT_PATH = 'src/lib/pois.json'
# --- End Configuration ---

def get_status(date_opened: str, date_closed: str) -> str:
    """Determines the store status based on open and closed dates."""
    if date_closed and date_closed.strip():
        return "Closed"
    if date_opened and date_opened.strip():
        return "Open"
    return "Unknown"

def process_csv():
    """
    Reads data from the specified CSV file, converts it to the required
    JSON structure, and writes it to the output file.
    """
    pois = []
    print(f"Reading data from '{CSV_FILE_PATH}'...")

    try:
        with open(CSV_FILE_PATH, mode='r', encoding='utf-8') as csvfile:
            # Sniff to detect the delimiter
            try:
                dialect = csv.Sniffer().sniff(csvfile.read(1024), delimiters=',\t;')
                csvfile.seek(0)
                reader = csv.DictReader(csvfile, dialect=dialect)
            except csv.Error:
                print("Warning: Could not detect CSV dialect, falling back to comma delimiter.")
                csvfile.seek(0)
                reader = csv.DictReader(csvfile)

            
            for index, row in enumerate(reader):
                try:
                    poi = {
                        # Generate a unique ID for each record
                        "id": row.get('entity_id', f"poi_{uuid.uuid4()}"),
                        "name": row.get('name', '').strip(),
                        "chain_name": row.get('chain_name', '').strip(),
                        "category": row.get('sub_category', '').strip(),
                        "dma": row.get('dma', '').strip(),
                        "city": row.get('city', '').strip(),
                        "state": row.get('state_name', '').strip(),
                        "visits": int(row.get('foot_traffic', 0) or 0),
                        "status": get_status(row.get('date_opened'), row.get('date_closed'))
                    }
                    pois.append(poi)
                except (ValueError, TypeError) as e:
                    print(f"Warning: Could not process row {index + 2}. Skipping. Error: {e}")
                    print(f"Row data: {row}")

    except FileNotFoundError:
        print(f"Error: Input file not found at '{CSV_FILE_PATH}'.")
        print("Please make sure you have created data.csv in the root and pasted your data into it.")
        return
    except Exception as e:
        print(f"An unexpected error occurred: {e}")
        return

    print(f"Successfully processed {len(pois)} records.")

    try:
        with open(JSON_OUTPUT_PATH, 'w', encoding='utf-8') as jsonfile:
            json.dump(pois, jsonfile, indent=2)
        print(f"Successfully wrote JSON data to '{JSON_OUTPUT_PATH}'.")
    except Exception as e:
        print(f"Error writing to JSON file: {e}")

if __name__ == '__main__':
    process_csv()
