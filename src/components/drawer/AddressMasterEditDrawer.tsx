import { useEffect, useMemo, useState } from "react";

import {
  Alert,
  AlertTitle,
  Button,
  Drawer,
  DrawerBody,
  IconButton,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  FormControl,
  FormLabel,
  HStack,
  Spacer,
  useToast,
  Text,
} from "@chakra-ui/react";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { Form, Formik } from "formik";
import { get } from "lodash";
import { MdModeEditOutline } from "react-icons/md";
import { FormField } from "../form/formField/FormField";
import { useContributionMaster } from "../../store/contribution/reducer";
import {
  REQUEST_CREATE_MASTER_ADDRESS,
  REQUEST_UPDATE_MASTER_ADDRESS,
  SET_MESSAGE_MASTER_ADDRESS,
} from "../../store/address/addressActions";
import { useAddressMaster } from "../../store/address/reducer";
import { DatePickerFeild } from "../form/formField/DatePickerFeild";
import { FormFieldTextArea } from "../form/formField/FormFieldTextArea";

interface Props {
  address?: any;
  isOpen: any;
  onClose: any;
}

const addSchema = Yup.object({
  addressVal: Yup.string().required("Required"),
  startTime: Yup.date().required("Required"),
});

const AddressMasterEditDrawer: React.FC<Props> = ({
  address,
  isOpen,
  onClose,
}) => {
  const dispatch = useDispatch();

  const { masterAddress, busy, message } = useAddressMaster();
  // console.log(masterTags);

  const toast = useToast();
  const [isDisabled, setDisabled] = useState(!!(address && address._id));

  const initialValue = useMemo(() => {
    if (address) {
      return {
        addressVal: address.address,
        startTime: address.dateTime ? address.dateTime : "",
      };
    }
    return {
      addressVal: "",
      startTime: "",
    };
  }, [address]);

  const onSubmit = (values: Record<string, any>) => {
    let payload: Record<string, any> = {
      address: values.addressVal,
      dateTime: values.startTime,
    };
    if (address) {
      const data = { payload, _id: address._id };
      dispatch({ type: REQUEST_UPDATE_MASTER_ADDRESS, data });
    } else {
      dispatch({ type: REQUEST_CREATE_MASTER_ADDRESS, payload });
    }
  };

  const articles = useMemo(() => {
    return masterAddress;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (address) {
      const articleFromStore = masterAddress.find(
        (ml: any) => ml._id === address._id
      );
      if (articleFromStore !== address) {
        toast({
          title: "Success.",
          description: "Address is updated.",
          status: "success",
          isClosable: true,
          position: "top-right",
        });
        onClose();
      }
    } else if (articles.length !== masterAddress.length) {
      toast({
        title: "Success.",
        description: "Address is created.",
        status: "success",
        isClosable: true,
        position: "top-right",
      });
      onClose();
    }
  }, [articles, masterAddress, address, onClose, toast]);

  return (
    <Formik
      initialValues={initialValue}
      validationSchema={addSchema}
      onSubmit={onSubmit}
    >
      {({ values, setFieldValue, errors, touched, submitForm }) => (
        <Form>
          <Drawer
            isOpen={isOpen}
            placement="right"
            size={"md"}
            onClose={() => {
              onClose();
              dispatch({ type: SET_MESSAGE_MASTER_ADDRESS });
            }}
            closeOnOverlayClick={busy}
          >
            <DrawerOverlay />
            <DrawerContent>
              <DrawerHeader backgroundColor={"gray.100"} alignItems={"stretch"}>
                <Flex>
                  {get(address, "title") || "Add Address, Date and Time"}
                  <Spacer></Spacer>
                  {/* {user && user._id && (
                    <IconButton
                      aria-label="update Category"
                      key={"updateCategory"}
                      alignSelf={"end"}
                      onClick={() => {
                        setDisabled(!isDisabled);
                      }}
                      icon={<MdModeEditOutline />}
                    ></IconButton>
                  )} */}
                </Flex>

                {message && (
                  <Alert status="error">
                    <AlertTitle>{message}</AlertTitle>
                  </Alert>
                )}
              </DrawerHeader>
              <DrawerBody>
                <FormFieldTextArea
                  required={true}
                  // disabled={isDisabled}
                  name="Address : "
                  fieldName="addressVal"
                  placeholder="Enter Address"
                  type="text"
                  error={
                    touched.addressVal
                      ? (errors.addressVal as string)
                      : undefined
                  }
                />

                <DatePickerFeild
                  required={true}
                  name={"Address Date "}
                  fieldName={"startTime"}
                  value={values["startTime"]}
                  disabled={isDisabled}
                  placeholder={`📆 Select Address Date and Time`}
                  error={
                    touched.startTime ? (errors.startTime as string) : undefined
                  }
                />
              </DrawerBody>
              <DrawerFooter backgroundColor={"gray.100"}>
                <Button
                  variant="outline"
                  mr={3}
                  onClick={() => {
                    onClose();
                    dispatch({ type: SET_MESSAGE_MASTER_ADDRESS });
                  }}
                  // disabled={busy}
                >
                  Close
                </Button>
                <Button
                  colorScheme="blue"
                  onClick={submitForm}
                  // disabled={busy || isDisabled}
                >
                  {address && address._id ? "Update" : "Save"}
                </Button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </Form>
      )}
    </Formik>
  );
};

export default AddressMasterEditDrawer;
