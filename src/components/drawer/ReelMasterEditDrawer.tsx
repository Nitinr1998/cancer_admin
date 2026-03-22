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
import SingleImageUpload from "../ImageFormField/SingleImageUpload";
import Select from "react-select";
import { useTeamMaster } from "../../store/team/reducer";
import { useDesignationMaster } from "../../store/designation/reducer";
import {
  REQUEST_CREATE_MASTER_REELS,
  REQUEST_UPDATE_MASTER_REELS,
  SET_MESSAGE_MASTER_REELS,
} from "../../store/reels/reelsActionTypes";
import { useReelMaster } from "../../store/reels/reducer";
import VideoUpload from "../ImageFormField/VideoUpload";

interface Props {
  reel?: any;
  isOpen: any;
  onClose: any;
}

const addSchema = Yup.object({
  title: Yup.string().required("Required"),
  caption: Yup.string().required("Required"),
});

const ReelMasterEditDrawer: React.FC<Props> = ({ reel, isOpen, onClose }) => {
  const dispatch = useDispatch();
  const [show, setShow] = useState("video");
  const { masterReels, busy, message } = useReelMaster();

  // console.log(masterTags);

  const toast = useToast();
  const [isDisabled, setDisabled] = useState(!!(reel && reel._id));

  const initialValue = useMemo(() => {
    if (reel) {
      setShow(reel.videoId ? "video" : "image");
      return {
        caption: reel.caption,
        title: reel.title,
        videoId: reel.videoId ? reel.videoId : "",
        imageId: reel.imageId ? reel.imageId : "",
      };
    }
    return {
      caption: "",
      title: "",
      videoId: "",
      imageId: "",
    };
  }, [reel]);

  const onSubmit = (values: Record<string, any>) => {
    // console.log(values)
    let payload: Record<string, any> = {
      title: values.title,
      caption: values.caption,
      imageId: values.imageId ? values.imageId : null,
      videoId: values.videoId ? values.videoId : null,
    };
    console.log(payload);
    if (reel) {
      const data = { payload, _id: reel._id };
      dispatch({ type: REQUEST_UPDATE_MASTER_REELS, data });
    } else {
      dispatch({ type: REQUEST_CREATE_MASTER_REELS, payload });
    }
  };

  const articles = useMemo(() => {
    return masterReels;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (reel) {
      const articleFromStore = masterReels.find(
        (ml: any) => ml._id === reel._id
      );
      if (articleFromStore !== reel) {
        toast({
          title: "Success.",
          description: "Reels is updated.",
          status: "success",
          isClosable: true,
          position: "top-right",
        });
        onClose();
      }
    } else if (articles.length !== masterReels.length) {
      toast({
        title: "Success.",
        description: "Reels is created.",
        status: "success",
        isClosable: true,
        position: "top-right",
      });
      onClose();
    }
  }, [articles, masterReels, reel, onClose, toast]);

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
              dispatch({ type: SET_MESSAGE_MASTER_REELS });
            }}
            closeOnOverlayClick={busy}
          >
            <DrawerOverlay />
            <DrawerContent>
              <DrawerHeader backgroundColor={"gray.100"} alignItems={"stretch"}>
                <Flex>
                  {get(reel, "title") || "Add Reel"}
                  <Spacer></Spacer>
                  {/* {reel && reel._id && (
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
                <Box paddingTop={1} paddingBottom={1}>
                  <FormControl isRequired>
                    <RadioGroup
                      onChange={(val) => {
                        // setFieldValue("isFeatured", val === "true");
                        setShow(val);
                      }}
                      value={show?.toString()}
                    >
                      <Stack direction="row">
                        <FormLabel>Add Video or Image :</FormLabel>
                        <Radio value={"video"}>Video</Radio>
                        <Radio value={"image"}>Image</Radio>
                      </Stack>
                    </RadioGroup>
                  </FormControl>
                </Box>

                {show === "video" ? (
                  <>
                    <FormLabel>Video :</FormLabel>
                    <VideoUpload
                      // disabled={isDisabled}
                      video={values["videoId"]}
                      onSuccess={(fileList: any) => {
                        if (fileList) setFieldValue("videoId", fileList);
                      }}
                    ></VideoUpload>
                  </>
                ) : (
                  <>
                    <FormLabel>Image :</FormLabel>
                    <SingleImageUpload
                      // disabled={isDisabled}
                      image={values["imageId"]}
                      onSuccess={(fileList: any) => {
                        if (fileList) setFieldValue("imageId", fileList);
                      }}
                    ></SingleImageUpload>
                  </>
                )}

                <FormField
                  required={true}
                  // disabled={isDisabled}
                  name="Title : "
                  fieldName="title"
                  placeholder="Enter Title"
                  type="text"
                  error={touched.title ? (errors.title as string) : undefined}
                />

                <FormField
                  required={true}
                  // disabled={isDisabled}
                  name="Caption : "
                  fieldName="caption"
                  placeholder="Enter Caption"
                  type="text"
                  error={
                    touched.caption ? (errors.caption as string) : undefined
                  }
                />
              </DrawerBody>
              <DrawerFooter backgroundColor={"gray.100"}>
                <Button
                  variant="outline"
                  mr={3}
                  onClick={() => {
                    onClose();
                    dispatch({ type: SET_MESSAGE_MASTER_REELS });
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
                  {reel && reel._id ? "Update" : "Save"}
                </Button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </Form>
      )}
    </Formik>
  );
};

export default ReelMasterEditDrawer;
