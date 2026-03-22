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
  REQUEST_CREATE_MASTER_CONTRIBUTION,
  REQUEST_UPDATE_MASTER_CONTRIBUTION,
  SET_MESSAGE_MASTER_CONTRIBUTION,
} from "../../store/contribution/contributionActions";
import { useContributionMaster } from "../../store/contribution/reducer";

interface Props {
  contribution?: any;
  isOpen: any;
  onClose: any;
}

const addSchema = Yup.object({
  title: Yup.string().required("Required"),
  price: Yup.number().required("Required"),
});

const ContributionDrawer: React.FC<Props> = ({
  contribution,
  isOpen,
  onClose,
}) => {
  const dispatch = useDispatch();

  const { masterContribution, busy, message } = useContributionMaster();
  // console.log(masterTags);

  const toast = useToast();
  const [isDisabled, setDisabled] = useState(
    !!(contribution && contribution._id)
  );

  const initialValue = useMemo(() => {
    if (contribution) {
      return {
        title: contribution.title,
        price: contribution.price,
      };
    }
    return {
      title: "",
      price: "",
    };
  }, [contribution]);

  const onSubmit = (values: Record<string, any>) => {
    let payload: Record<string, any> = {
      title: values.title,
      price: values.price,
    };
    if (contribution) {
      const data = { payload, _id: contribution._id };
      dispatch({ type: REQUEST_UPDATE_MASTER_CONTRIBUTION, data });
    } else {
      dispatch({ type: REQUEST_CREATE_MASTER_CONTRIBUTION, payload });
    }
  };

  const articles = useMemo(() => {
    return masterContribution;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (contribution) {
      const articleFromStore = masterContribution.find(
        (ml: any) => ml._id === contribution._id
      );
      if (articleFromStore !== contribution) {
        toast({
          title: "Success.",
          description: "Contribution is updated.",
          status: "success",
          isClosable: true,
          position: "top-right",
        });
        onClose();
      }
    } else if (articles.length !== masterContribution.length) {
      toast({
        title: "Success.",
        description: "Contribution is created.",
        status: "success",
        isClosable: true,
        position: "top-right",
      });
      onClose();
    }
  }, [articles, masterContribution, contribution, onClose, toast]);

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
              dispatch({ type: SET_MESSAGE_MASTER_CONTRIBUTION });
            }}
            closeOnOverlayClick={busy}
          >
            <DrawerOverlay />
            <DrawerContent>
              <DrawerHeader backgroundColor={"gray.100"} alignItems={"stretch"}>
                <Flex>
                  {get(contribution, "title") || "Add Designation"}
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
                  name="Title : "
                  fieldName="title"
                  placeholder="Enter Title"
                  type="text"
                  error={touched.title ? (errors.title as string) : undefined}
                />
                <FormField
                  required={true}
                  // disabled={isDisabled}
                  name="Price : "
                  fieldName="price"
                  placeholder="Enter Price"
                  type="number"
                  error={touched.price ? (errors.price as string) : undefined}
                />
              </DrawerBody>
              <DrawerFooter backgroundColor={"gray.100"}>
                <Button
                  variant="outline"
                  mr={3}
                  onClick={() => {
                    onClose();
                    dispatch({ type: SET_MESSAGE_MASTER_CONTRIBUTION });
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
                  {contribution && contribution._id ? "Update" : "Save"}
                </Button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </Form>
      )}
    </Formik>
  );
};

export default ContributionDrawer;
