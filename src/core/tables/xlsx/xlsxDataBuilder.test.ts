import { describe, expect, it } from '@jest/globals';
import { VIEW_WITH_COMPLEX_ROW_AND_COLUMN_VARIABLES } from "../../conversion/fixtures/exportingUtils";
import { extractSelectableVariableValues } from "../../conversion";
import { convertPxGrafResponseToView } from "../../conversion/viewUtils";
import { TABLE_WITH_ONLY_COLUMN_VARIABLES } from "../../conversion/fixtures/tableChart";
import { TABLE_WITH_ONE_CELL, TABLE_WITH_ONLY_ROW_VARIABLES, TABLE_WITH_ROW_AND_COLUMN_VARIABLES } from "../../../stories/fixtures/table";
import { XLSX_FIXTURES_COL_VARS, XLSX_FIXTURES_COMPLEX_VIEW_ROW_AND_COL_VARS, XLSX_FIXTURES_ONE_CELL, XLSX_FIXTURES_ROW_AND_COL_VARS, XLSX_FIXTURES_ROW_VARS } from "../fixtures/xlsxFixtures";
import { buildCellRows } from "./xlsxDataBuilder";
import { generateCsv } from "../csvTable";
import { View } from "../../types/view";

const locales = ['fi', 'sv', 'en'];

describe('xlsx', () => {

    it.each(locales)('should round numeric cells consistently with CSV for %p locale', (locale) => {
        const cells = [
            { value: 7.55, precision: 1 },
            { value: -7.55, precision: 1 },
            { value: 1.005, precision: 2 },
            { value: -1.005, precision: 2 },
            { value: 7.54, precision: 1 },
            { value: -7.54, precision: 1 },
            { value: 0.53, precision: 1 }
        ];
        const view: View = {
            ...VIEW_WITH_COMPLEX_ROW_AND_COLUMN_VARIABLES,
            subheaderValues: [],
            columnNameGroups: [],
            series: [{
                rowNameGroup: [],
                series: cells.map(cell => ({ ...cell, preliminary: false }))
            }]
        };
        const expected = [7.6, -7.6, 1.01, -1.01, 7.5, -7.5, 0.5];
        const delimiter = locale === 'en' ? ',' : ';';
        const csvValues = generateCsv(view, locale).split('\n')[1].split(delimiter)
            .map(value => Number(value.replace(',', '.').replace('\u2212', '-')));

        expect(buildCellRows(view, locale)[1]).toEqual(expected);
        expect(csvValues).toEqual(expected);
    });

    it.each(locales)('should generate valid output matching the fixture for %p locale', (locale) => {
        const view = VIEW_WITH_COMPLEX_ROW_AND_COLUMN_VARIABLES;
        const stringTable = buildCellRows(view, locale);

        expect(stringTable).toEqual(XLSX_FIXTURES_COMPLEX_VIEW_ROW_AND_COL_VARS[locale]);
    });

    it.each(locales)('should generate valid output matching the fixture for %p locale with input with only col vars', (locale) => {
        const mockVarSelections = extractSelectableVariableValues(
            TABLE_WITH_ONLY_COLUMN_VARIABLES.pxGraphData.selectableVariableCodes,
            TABLE_WITH_ONLY_COLUMN_VARIABLES.pxGraphData.metaData,
            TABLE_WITH_ONLY_COLUMN_VARIABLES.pxGraphData.visualizationSettings.defaultSelectableVariableCodes,
            TABLE_WITH_ONLY_COLUMN_VARIABLES.selectedVariableCodes);
        const view = convertPxGrafResponseToView(TABLE_WITH_ONLY_COLUMN_VARIABLES.pxGraphData, mockVarSelections);
        const stringTable = buildCellRows(view, locale);

        expect(stringTable).toEqual(XLSX_FIXTURES_COL_VARS[locale]);
    });

    it.each(locales)('should generate valid output matching the fixture for %p locale with input with only col vars', (locale) => {
        const mockVarSelections = extractSelectableVariableValues(
            TABLE_WITH_ONLY_ROW_VARIABLES.pxGraphData.selectableVariableCodes,
            TABLE_WITH_ONLY_ROW_VARIABLES.pxGraphData.metaData,
            TABLE_WITH_ONLY_ROW_VARIABLES.pxGraphData.visualizationSettings.defaultSelectableVariableCodes,
            TABLE_WITH_ONLY_ROW_VARIABLES.selectedVariableCodes);
        const view = convertPxGrafResponseToView(TABLE_WITH_ONLY_ROW_VARIABLES.pxGraphData, mockVarSelections);
        const stringTable = buildCellRows(view, locale);

        expect(stringTable).toEqual(XLSX_FIXTURES_ROW_VARS[locale]);
    });

    it.each(locales)('should generate valid output matching the fixture for %p locale with row and col vars', (locale) => {
        const mockVarSelections = extractSelectableVariableValues(
            TABLE_WITH_ROW_AND_COLUMN_VARIABLES.pxGraphData.selectableVariableCodes,
            TABLE_WITH_ROW_AND_COLUMN_VARIABLES.pxGraphData.metaData,
            TABLE_WITH_ROW_AND_COLUMN_VARIABLES.pxGraphData.visualizationSettings.defaultSelectableVariableCodes,
            TABLE_WITH_ROW_AND_COLUMN_VARIABLES.selectedVariableCodes);
        const view = convertPxGrafResponseToView(TABLE_WITH_ROW_AND_COLUMN_VARIABLES.pxGraphData, mockVarSelections);
        const stringTable = buildCellRows(view, locale);

        expect(stringTable).toEqual(XLSX_FIXTURES_ROW_AND_COL_VARS[locale]);
    });

    it.each(locales)('should generate valid output matching the fixture for %p locale with input that has only one cell', (locale) => {
        const mockVarSelections = extractSelectableVariableValues(
            TABLE_WITH_ONE_CELL.pxGraphData.selectableVariableCodes,
            TABLE_WITH_ONE_CELL.pxGraphData.metaData,
            TABLE_WITH_ONE_CELL.pxGraphData.visualizationSettings.defaultSelectableVariableCodes,
            TABLE_WITH_ONE_CELL.selectedVariableCodes);
        const view = convertPxGrafResponseToView(TABLE_WITH_ONE_CELL.pxGraphData, mockVarSelections);
        const stringTable = buildCellRows(view, locale);

        expect(stringTable).toEqual(XLSX_FIXTURES_ONE_CELL[locale]);
    });
});