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
import { FormFieldTextArea } from "../form/formField/FormFieldTextArea";
import SingleImageUpload from "../ImageFormField/SingleImageUpload";
import {
  REQUEST_UPDATE_MASTER_USER,
  SET_MESSAGE_MASTER_USER,
} from "../../store/user/userActionTypes";
import { useUserMaster } from "../../store/user/reducer";

interface Props {
  user?: any;
  isOpen: any;
  onClose: any;
}

const addSchema = Yup.object({
  profileImage: Yup.mixed().required("A file is required"),
  name: Yup.string().required("Required"),
  email: Yup.string().required("Required"),
});

const UserEditDrawer: React.FC<Props> = ({ user, isOpen, onClose }) => {
  const dispatch = useDispatch();

  const { masterUser, busy, message } = useUserMaster();
  // console.log(masterTags);

  const toast = useToast();
  const [isDisabled, setDisabled] = useState(!!(user && user._id));

  const initialValue = useMemo(() => {
    if (user) {
      return {
        profileImage: user.profileImage ? user.profileImage : "",
        name: user.name,
        email: user.email,
      };
    }
    return {
      profileImage: "",
      name: "",
      email: "",
    };
  }, [user]);

  const onSubmit = (values: Record<string, any>) => {
    // console.log(values);
    let payload: Record<string, any> = {
      name: values.name,
      email: values.email,
      profileImage: values.profileImage,
    };
    // console.log(payload);
    if (user) {
      const data = { payload, _id: user._id };
      dispatch({ type: REQUEST_UPDATE_MASTER_USER, data });
    } else {
      //   dispatch({ type: REQUEST_CREATE_MASTER_U, payload });
    }
  };

  const articles = useMemo(() => {
    return masterUser;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (user) {
      const articleFromStore = masterUser.find(
        (ml: any) => ml._id === user._id
      );
      if (articleFromStore !== user) {
        toast({
          title: "Success.",
          description: "User is updated.",
          status: "success",
          isClosable: true,
          position: "top-right",
        });
        onClose();
      }
    } else if (articles.length !== masterUser.length) {
      toast({
        title: "Success.",
        description: "User is created.",
        status: "success",
        isClosable: true,
        position: "top-right",
      });
      onClose();
    }
  }, [articles, masterUser, user, onClose, toast]);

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
              dispatch({ type: SET_MESSAGE_MASTER_USER });
            }}
            closeOnOverlayClick={busy}
          >
            <DrawerOverlay />
            <DrawerContent>
              <DrawerHeader backgroundColor={"gray.100"} alignItems={"stretch"}>
                <Flex>
                  {get(user, "name") || "Add User"}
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
                <FormLabel>Image :</FormLabel>
                <SingleImageUpload
                  // disabled={isDisabled}
                  image={values["profileImage"]}
                  onSuccess={(fileList: any) => {
                    setFieldValue("profileImage", fileList);
                  }}
                ></SingleImageUpload>

                <p style={{ color: "red", marginBottom: "10px" }}>
                  {errors.profileImage as string}
                </p>

                <FormField
                  required={true}
                  // disabled={isDisabled}
                  name="Name : "
                  fieldName="name"
                  placeholder="Enter Name"
                  type="text"
                  error={touched.name ? (errors.name as string) : undefined}
                />

                <FormField
                  required={true}
                  // disabled={isDisabled}
                  name="Email : "
                  fieldName="email"
                  placeholder="Enter Email"
                  type="text"
                  error={touched.email ? (errors.email as string) : undefined}
                />
              </DrawerBody>
              <DrawerFooter backgroundColor={"gray.100"}>
                <Button
                  variant="outline"
                  mr={3}
                  onClick={() => {
                    onClose();
                    dispatch({ type: SET_MESSAGE_MASTER_USER });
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

export default UserEditDrawer;
