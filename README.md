# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Using Your Own Data

This application uses a JSON file at `src/lib/pois.json` as its data source. You can use your own data by converting a CSV file into this format.

### 1. Prepare Your CSV

Create a CSV file named `data.csv` in the root directory of this project. It must have the following columns in the header row:

`name,chain_name,category,dma,city,state,visits,is_open`

- `visits` should be a number.
- `is_open` should be `TRUE` or `FALSE`.

A sample `data.csv` has been included in the project for you to use as a template.

### 2. Run the Conversion Script

A Python script is provided to convert your `data.csv` file into the `src/lib/pois.json` file that the application uses.

To run the script, open a terminal in the project's root directory and execute the following command:

```bash
python3 scripts/convert_csv_to_json.py
```

*Note: You may need to use `python` instead of `python3` depending on your system's Python installation.*

### 3. Restart the Application

After the script successfully generates the new `src/lib/pois.json` file, restart your Next.js development server. The application will now use your custom dataset.
