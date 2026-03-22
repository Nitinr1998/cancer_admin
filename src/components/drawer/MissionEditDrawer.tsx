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
import { FormFieldTextArea } from "../form/formField/FormFieldTextArea";
import { useMissionMaster } from "../../store/mission/reducer";
import {
  REQUEST_CREATE_MASTER_MISSION,
  REQUEST_UPDATE_MASTER_MISSION,
  SET_MESSAGE_MASTER_MISSION,
} from "../../store/mission/missionActionTypes";

interface Props {
  mission?: any;
  isOpen: any;
  onClose: any;
}

const addSchema = Yup.object({
  imageId: Yup.mixed().required("A file is required"),
  description: Yup.string().required("Required"),
});

const MissionEditDrawer: React.FC<Props> = ({ mission, isOpen, onClose }) => {
  const dispatch = useDispatch();

  const { masterMission, busy, message } = useMissionMaster();

  // console.log(masterTags);

  const toast = useToast();
  const [isDisabled, setDisabled] = useState(!!(mission && mission._id));

  const initialValue = useMemo(() => {
    if (mission) {
      return {
        imageId: mission.imageId ? mission.imageId : "",
        description: mission.description,
      };
    }
    return {
      imageId: "",
      description: "",
    };
  }, [mission]);

  const onSubmit = (values: Record<string, any>) => {
    // console.log(values)
    let payload: Record<string, any> = {
      description: values.description,
      imageId: values.imageId,
    };
    // console.log(payload)
    if (mission) {
      const data = { payload, _id: mission._id };
      dispatch({ type: REQUEST_UPDATE_MASTER_MISSION, data });
    } else {
      dispatch({ type: REQUEST_CREATE_MASTER_MISSION, payload });
    }
  };

  const articles = useMemo(() => {
    return masterMission;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (mission) {
      const articleFromStore = masterMission.find(
        (ml: any) => ml._id === mission._id
      );
      if (articleFromStore !== mission) {
        toast({
          title: "Success.",
          description: "Blog is updated.",
          status: "success",
          isClosable: true,
          position: "top-right",
        });
        onClose();
      }
    } else if (articles.length !== masterMission.length) {
      toast({
        title: "Success.",
        description: "Blog is created.",
        status: "success",
        isClosable: true,
        position: "top-right",
      });
      onClose();
    }
  }, [articles, masterMission, mission, onClose, toast]);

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
              dispatch({ type: SET_MESSAGE_MASTER_MISSION });
            }}
            closeOnOverlayClick={busy}
          >
            <DrawerOverlay />
            <DrawerContent>
              <DrawerHeader backgroundColor={"gray.100"} alignItems={"stretch"}>
                <Flex>
                  {get(mission, "name") || "Add Our Mission"}
                  <Spacer></Spacer>
                  {/* {mission && mission._id && (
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
                    dispatch({ type: SET_MESSAGE_MASTER_MISSION });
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
                  {mission && mission._id ? "Update" : "Save"}
                </Button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </Form>
      )}
    </Formik>
  );
};

export default MissionEditDrawer;
