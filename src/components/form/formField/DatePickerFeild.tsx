import React, { useMemo, useState } from "react";
import styles from "./Calender.module.css";
import "react-calendar/dist/Calendar.css";
import { Box, useToast } from "@chakra-ui/react";
import { Flex, FormControl, FormLabel, HStack, Spacer } from "@chakra-ui/react";
import { Field } from "formik";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment";
// import moment from "moment-timezone";

export interface FieldType {
  required: boolean;
  name: string;
  value: any;
  fieldName: string;
  disabled?: boolean;
  error: string | undefined;
  placeholder?: string;
}

export const DatePickerFeild: React.FC<FieldType> = (props) => {
  const [startDate, setStartDate] = useState<any>(new Date());
  //   console.log(startDate);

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
          //   console.log(moment(field.value).format("MMMM d, yyyy HH:mm"));
          return (
            <Box mt={1} className={styles.innerPopupDiv}>
              <DatePicker
                selected={field.value ? moment(field.value).toDate() : null}
                className="customDatePicker"
                showMonthDropdown
                showYearDropdown
                onChange={(date: any) => {
                  setStartDate(date ? date : "");
                  form.setFieldValue(props.fieldName, date ? date : "");
                }}
                showTimeSelect
                // disabled={props.disabled}
                // timeFormat="HH:mm"
                placeholderText={props.placeholder}
                dateFormat="MMMM d, yyyy h:mm aa"
                minDate={new Date()}
                isClearable={true}
              />
            </Box>
          );
        }}
      </Field>
    </FormControl>
  );
};
