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
import SingleImageUpload from "../ImageFormField/SingleImageUpload";
import {
  REQUEST_CREATE_MASTER_BLOG,
  REQUEST_UPDATE_MASTER_BLOG,
  SET_MESSAGE_MASTER_BLOG,
} from "../../store/blog/blogActionTypes";
import { useBlogMaster } from "../../store/blog/reducer";
import { FormFieldTextArea } from "../form/formField/FormFieldTextArea";

interface Props {
  blog?: any;
  isOpen: any;
  onClose: any;
}

const addSchema = Yup.object({
  imageId: Yup.mixed().required("A file is required"),
  description: Yup.string().required("Required"),
});

const BlogMasterEditDrawer: React.FC<Props> = ({ blog, isOpen, onClose }) => {
  const dispatch = useDispatch();

  const { masterBlog, busy, message } = useBlogMaster();

  // console.log(masterTags);

  const toast = useToast();
  const [isDisabled, setDisabled] = useState(!!(blog && blog._id));

  const initialValue = useMemo(() => {
    if (blog) {
      return {
        imageId: blog.imageId ? blog.imageId : "",
        description: blog.description,
      };
    }
    return {
      imageId: "",
      description: "",
    };
  }, [blog]);

  const onSubmit = (values: Record<string, any>) => {
    // console.log(values)
    let payload: Record<string, any> = {
      description: values.description,
      imageId: values.imageId,
    };
    // console.log(payload)
    if (blog) {
      const data = { payload, _id: blog._id };
      dispatch({ type: REQUEST_UPDATE_MASTER_BLOG, data });
    } else {
      dispatch({ type: REQUEST_CREATE_MASTER_BLOG, payload });
    }
  };

  const articles = useMemo(() => {
    return masterBlog;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (blog) {
      const articleFromStore = masterBlog.find(
        (ml: any) => ml._id === blog._id
      );
      if (articleFromStore !== blog) {
        toast({
          title: "Success.",
          description: "Blog is updated.",
          status: "success",
          isClosable: true,
          position: "top-right",
        });
        onClose();
      }
    } else if (articles.length !== masterBlog.length) {
      toast({
        title: "Success.",
        description: "Blog is created.",
        status: "success",
        isClosable: true,
        position: "top-right",
      });
      onClose();
    }
  }, [articles, masterBlog, blog, onClose, toast]);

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
              dispatch({ type: SET_MESSAGE_MASTER_BLOG });
            }}
            closeOnOverlayClick={busy}
          >
            <DrawerOverlay />
            <DrawerContent>
              <DrawerHeader backgroundColor={"gray.100"} alignItems={"stretch"}>
                <Flex>
                  {get(blog, "name") || "Add Banner"}
                  <Spacer></Spacer>
                  {/* {blog && blog._id && (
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
                  {errors.imageId ? (errors.imageId as string) : undefined}
                </p>

                <FormFieldTextArea
                  required={true}
                  // disabled={isDisabled}
                  name="Description : "
                  fieldName="description"
                  // placeholder="Enter Title"
                  type="text"
                  error={
                    touched.description
                      ? (errors.description as string)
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
                    dispatch({ type: SET_MESSAGE_MASTER_BLOG });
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
                  {blog && blog._id ? "Update" : "Save"}
                </Button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </Form>
      )}
    </Formik>
  );
};

export default BlogMasterEditDrawer;
