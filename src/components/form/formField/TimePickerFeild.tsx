import React, { useMemo, useState } from "react";
import styles from "./Calender.module.css";
import "react-calendar/dist/Calendar.css";
import { Box } from "@chakra-ui/react";
import { Flex, FormControl, FormLabel, HStack, Spacer } from "@chakra-ui/react";
import { Field } from "formik";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export interface FieldType {
  required: boolean;
  name: string;
  value: any;
  fieldName: string;
  disabled?: boolean;
  error: string | undefined;
  placeholder?: string;
}

export const DatePickerField: React.FC<FieldType> = (props) => {
  const [startDate, setStartDate] = useState<any>(new Date());

  return (
    <FormControl isRequired={props.required}>
      <Flex width="100%">
        <HStack>
          <FormLabel>{props.name}</FormLabel>
          <Spacer></Spacer>
          <p style={{ color: "red" }}>{props.error}</p>
        </HStack>
      </Flex>
      <Field
        name={props.fieldName}
        className={props.error ? styles.errorField : styles.field}
      >
        {/* @ts-ignore */}
        {({ field, meta: { touched }, form }) => {
          return (
            <Box mt={1} className={styles.innerPopupDiv}>
              <DatePicker
                selected={field.value ? field.value : null}
                className="customTimePicker"
                showTimeSelect
                showTimeSelectOnly
                timeFormat="HH:mm"
                onChange={(date: any) => {
                  setStartDate(date ? date : "");

                  form.setFieldValue(props.fieldName, date ? date : "");
                }}
                disabled={props.disabled}
                placeholderText={props.placeholder}
                dateFormat="HH:mm"
                isClearable={true}
              />
            </Box>
          );
        }}
      </Field>
    </FormControl>
  );
};
