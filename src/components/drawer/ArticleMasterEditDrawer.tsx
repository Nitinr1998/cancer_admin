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
  Box,
  RadioGroup,
  Stack,
  Radio,
} from "@chakra-ui/react";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { Form, Formik } from "formik";
import { get } from "lodash";
import { MdModeEditOutline } from "react-icons/md";
import { FormField } from "../form/formField/FormField";
import {
  REQUEST_CREATE_MASTER_ARTICLE,
  REQUEST_UPDATE_MASTER_ARTICLE,
  SET_MESSAGE_MASTER_ARTICLE,
} from "../../store/article/articleActionTypes";
import { FormFieldTextArea } from "../form/formField/FormFieldTextArea";
import { useArticleMaster } from "../../store/article/reducer";
import SingleImageUpload from "../ImageFormField/SingleImageUpload";

interface Props {
  article?: any;
  isOpen: any;
  onClose: any;
}

const addSchema = Yup.object({
  imageId: Yup.mixed().required("A file is required"),
  title: Yup.string().required("Required"),
  description: Yup.string().required("Required"),
  // isFeatured: Yup.boolean().required("Required"),
});

const ArticleMasterEditDrawer: React.FC<Props> = ({
  article,
  isOpen,
  onClose,
}) => {
  const dispatch = useDispatch();

  const { masterArticle, busy, message } = useArticleMaster();
  // console.log(masterTags);

  const toast = useToast();
  const [isDisabled, setDisabled] = useState(!!(article && article._id));

  const initialValue = useMemo(() => {
    if (article) {
      return {
        imageId: article.imageId ? article.imageId : "",
        title: article.title,
        description: article.description,
        // isFeatured: article.isFeatured,
      };
    }
    return {
      imageId: "",
      title: "",
      description: "",
      // isFeatured: false,
    };
  }, [article]);

  const onSubmit = (values: Record<string, any>) => {
    // console.log(values)
    let payload: Record<string, any> = {
      title: values.title,
      description: values.description,
      imageId: values.imageId,
      // isFeatured: values.isFeatured,
    };
    // console.log(payload)
    if (article) {
      let payload: Record<string, any> = {
        title: values.title,
        description: values.description,
        imageId: values.imageId,
        // isFeatured: values.isFeatured,
      };
      const data = { payload, _id: article._id };
      dispatch({ type: REQUEST_UPDATE_MASTER_ARTICLE, data });
    } else {
      dispatch({ type: REQUEST_CREATE_MASTER_ARTICLE, payload });
    }
  };

  const articles = useMemo(() => {
    return masterArticle;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (article) {
      const articleFromStore = masterArticle.find(
        (ml: any) => ml._id === article._id
      );
      if (articleFromStore !== article) {
        toast({
          title: "Success.",
          description: "Article is updated.",
          status: "success",
          isClosable: true,
          position: "top-right",
        });
        onClose();
      }
    } else if (articles.length !== masterArticle.length) {
      toast({
        title: "Success.",
        description: "Article is created.",
        status: "success",
        isClosable: true,
        position: "top-right",
      });
      onClose();
    }
  }, [articles, masterArticle, article, onClose, toast]);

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
              dispatch({ type: SET_MESSAGE_MASTER_ARTICLE });
            }}
            closeOnOverlayClick={busy}
          >
            <DrawerOverlay />
            <DrawerContent>
              <DrawerHeader backgroundColor={"gray.100"} alignItems={"stretch"}>
                <Flex>
                  {get(article, "title") || "Add Article"}
                  <Spacer></Spacer>
                  {/* {article && article._id && (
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
                  image={values["imageId"]}
                  onSuccess={(fileList: any) => {
                    setFieldValue("imageId", fileList);
                  }}
                ></SingleImageUpload>

                <p style={{ color: "red", marginBottom: "10px" }}>
                  {errors.imageId as string}
                </p>

                <FormField
                  required={true}
                  // disabled={isDisabled}
                  name="Title : "
                  fieldName="title"
                  placeholder="Enter Title"
                  type="text"
                  error={touched.title ? (errors.title as string) : undefined}
                />

                <FormFieldTextArea
                  required={true}
                  // disabled={isDisabled}
                  name="Description : "
                  fieldName="description"
                  // placeholder="Enter Title"
                  type="text"
                  error={touched.title ? (errors.title as string) : undefined}
                />

                {/* <Box paddingTop={1} paddingBottom={1}>
                  <FormControl isRequired>
                    <RadioGroup
                      onChange={(val) => {
                        setFieldValue("isFeatured", val === "true");
                      }}
                      value={values.isFeatured?.toString()}
                    >
                      <Stack direction="row">
                        <FormLabel>Is Featured :</FormLabel>
                        <Radio value={"true"}>Yes</Radio>
                        <Radio value={"false"}>No</Radio>
                      </Stack>
                    </RadioGroup>
                  </FormControl>
                </Box> */}
              </DrawerBody>
              <DrawerFooter backgroundColor={"gray.100"}>
                <Button
                  variant="outline"
                  mr={3}
                  onClick={() => {
                    onClose();
                    dispatch({ type: SET_MESSAGE_MASTER_ARTICLE });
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
                  {article && article._id ? "Update" : "Save"}
                </Button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </Form>
      )}
    </Formik>
  );
};

export default ArticleMasterEditDrawer;
