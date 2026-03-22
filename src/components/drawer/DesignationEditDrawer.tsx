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
import {
  REQUEST_CREATE_MASTER_DESIGNATION,
  REQUEST_UPDATE_MASTER_DESIGNATION,
  SET_MESSAGE_MASTER_DESIGNATION,
} from "../../store/designation/designationActionTypes";
import { useDesignationMaster } from "../../store/designation/reducer";

interface Props {
  user?: any;
  isOpen: any;
  onClose: any;
}

const addSchema = Yup.object({
  designation: Yup.string().required("Required"),
});

const DesignationEditDrawer: React.FC<Props> = ({ user, isOpen, onClose }) => {
  const dispatch = useDispatch();

  const { masterDesignation, busy, message } = useDesignationMaster();
  // console.log(masterTags);

  const toast = useToast();
  const [isDisabled, setDisabled] = useState(!!(user && user._id));

  const initialValue = useMemo(() => {
    if (user) {
      return {
        designation: user.designation,
      };
    }
    return {
      designation: "",
    };
  }, [user]);

  const onSubmit = (values: Record<string, any>) => {
    let payload: Record<string, any> = {
      designation: values.designation,
    };
    if (user) {
      const data = { payload, _id: user._id };
      dispatch({ type: REQUEST_UPDATE_MASTER_DESIGNATION, data });
    } else {
      dispatch({ type: REQUEST_CREATE_MASTER_DESIGNATION, payload });
    }
  };

  const articles = useMemo(() => {
    return masterDesignation;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (user) {
      const articleFromStore = masterDesignation.find(
        (ml: any) => ml._id === user._id
      );
      if (articleFromStore !== user) {
        toast({
          title: "Success.",
          description: "Designation is updated.",
          status: "success",
          isClosable: true,
          position: "top-right",
        });
        onClose();
      }
    } else if (articles.length !== masterDesignation.length) {
      toast({
        title: "Success.",
        description: "Designation is created.",
        status: "success",
        isClosable: true,
        position: "top-right",
      });
      onClose();
    }
  }, [articles, masterDesignation, user, onClose, toast]);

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
              dispatch({ type: SET_MESSAGE_MASTER_DESIGNATION });
            }}
            closeOnOverlayClick={busy}
          >
            <DrawerOverlay />
            <DrawerContent>
              <DrawerHeader backgroundColor={"gray.100"} alignItems={"stretch"}>
                <Flex>
                  {get(user, "title") || "Add Designation"}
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
                <FormField
                  required={true}
                  // disabled={isDisabled}
                  name="Designation : "
                  fieldName="designation"
                  placeholder="Enter Designation"
                  type="text"
                  error={
                    touched.designation
                      ? (errors.designation as string)
                      : undefined
                  }
                />
              </DrawerBody>
              <DrawerFooter backgroundColor={"gray.100"}>
                <Button
                  variant="outline"
                  mr={3}
                  onClick={() => {
                    onClose();
                    dispatch({ type: SET_MESSAGE_MASTER_DESIGNATION });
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
                  {user && user._id ? "Update" : "Save"}
                </Button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </Form>
      )}
    </Formik>
  );
};

export default DesignationEditDrawer;
