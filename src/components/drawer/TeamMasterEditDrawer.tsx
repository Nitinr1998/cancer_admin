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
import Select from "react-select";
import {
  REQUEST_CREATE_MASTER_TEAM,
  REQUEST_UPDATE_MASTER_TEAM,
  SET_MESSAGE_MASTER_TEAM,
} from "../../store/team/teamActionTypes";
import { useTeamMaster } from "../../store/team/reducer";
import { useDesignationMaster } from "../../store/designation/reducer";

interface Props {
  team?: any;
  isOpen: any;
  onClose: any;
}

const addSchema = Yup.object({
  image: Yup.mixed().required("A file is required"),
  name: Yup.string().required("Required"),
  designation: Yup.object().required("Required"),
});

const TeamMasterEditDrawer: React.FC<Props> = ({ team, isOpen, onClose }) => {
  const dispatch = useDispatch();

  const { masterTeam, busy, message } = useTeamMaster();
  const { masterDesignation } = useDesignationMaster();

  // console.log(masterTags);

  const toast = useToast();
  const [isDisabled, setDisabled] = useState(!!(team && team._id));

  const desiOption = useMemo(
    () =>
      masterDesignation.map((lc: Record<string, any>) => {
        return {
          label: lc.designation,
          value: lc._id,
        };
      }),
    [masterDesignation]
  );
  // console.log(team.designation._id);

  const initialValue = useMemo(() => {
    if (team) {
      return {
        image: team.image ? team.image : "",
        name: team.name,
        designation: desiOption.find(
          (to: any) => to.value === team.designation._id
        ),
      };
    }
    return {
      image: "",
      name: "",
      designation: "",
    };
  }, [team]);

  const onSubmit = (values: Record<string, any>) => {
    // console.log(values)
    let payload: Record<string, any> = {
      name: values.name,
      designation: values.designation.value,
      image: values.image,
    };
    // console.log(payload)
    if (team) {
      const data = { payload, _id: team._id };
      dispatch({ type: REQUEST_UPDATE_MASTER_TEAM, data });
    } else {
      dispatch({ type: REQUEST_CREATE_MASTER_TEAM, payload });
    }
  };

  const articles = useMemo(() => {
    return masterTeam;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (team) {
      const articleFromStore = masterTeam.find(
        (ml: any) => ml._id === team._id
      );
      if (articleFromStore !== team) {
        toast({
          title: "Success.",
          description: "Team is updated.",
          status: "success",
          isClosable: true,
          position: "top-right",
        });
        onClose();
      }
    } else if (articles.length !== masterTeam.length) {
      toast({
        title: "Success.",
        description: "Team is created.",
        status: "success",
        isClosable: true,
        position: "top-right",
      });
      onClose();
    }
  }, [articles, masterTeam, team, onClose, toast]);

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
              dispatch({ type: SET_MESSAGE_MASTER_TEAM });
            }}
            closeOnOverlayClick={busy}
          >
            <DrawerOverlay />
            <DrawerContent>
              <DrawerHeader backgroundColor={"gray.100"} alignItems={"stretch"}>
                <Flex>
                  {get(team, "name") || "Add Team"}
                  <Spacer></Spacer>
                  {/* {team && team._id && (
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
                  image={values["image"]}
                  onSuccess={(fileList: any) => {
                    setFieldValue("image", fileList);
                  }}
                ></SingleImageUpload>

                <p style={{ color: "red", marginBottom: "10px" }}>
                  {errors.image ? (errors.image as string) : undefined}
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

                <FormControl isRequired>
                  <Flex width="100%">
                    <HStack>
                      <FormLabel>Designation : </FormLabel>
                      <Spacer></Spacer>
                      <Text color={"red"}>
                        {touched.designation
                          ? (errors.designation as string)
                          : undefined}
                      </Text>
                    </HStack>
                  </Flex>
                  <Select
                    // isDisabled={isDisabled}
                    value={values["designation"]}
                    name="designation"
                    onChange={(event) => {
                      setFieldValue("designation", event);
                    }}
                    options={desiOption}
                    placeholder="Select a Designation"
                  />
                </FormControl>
              </DrawerBody>
              <DrawerFooter backgroundColor={"gray.100"}>
                <Button
                  variant="outline"
                  mr={3}
                  onClick={() => {
                    onClose();
                    dispatch({ type: SET_MESSAGE_MASTER_TEAM });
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
                  {team && team._id ? "Update" : "Save"}
                </Button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </Form>
      )}
    </Formik>
  );
};

export default TeamMasterEditDrawer;
