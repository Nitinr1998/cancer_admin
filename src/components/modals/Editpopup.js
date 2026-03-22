import React, { useEffect, useRef } from "react";
import styles from "./Popup.module.scss";
import { CgClose } from "react-icons/cg";
// import { SlArrowDown } from "react-icons/sl";
import { useState } from "react";
import moment from "moment";
import generatePDF, { Resolution, Margin } from "react-to-pdf";
import { set } from "lodash";
import axios from "axios";
import { REQUEST_MASTER_SCREEN } from "../../store/screen/screenActionTypes";
import { useDispatch } from "react-redux";
import { Spinner, useToast } from "@chakra-ui/react";

const RowComponent = ({ item, onValueChange }) => {
  const [values, setValues] = useState({
    // recommanded: item.recommanded,
    received: {},
    isRecommended: {},
  });

  useEffect(() => {
    if (item) {
      setValues((p) => ({
        ...p,
        received: item?.screeningName.map((item, i) => ({
          index: i,
          received: item?.received || false,
        })),
        isRecommended: item?.screeningName.map((item, i) => ({
          index: i,
          isRecommended: item?.isRecommended || false,
        })),
      }));
    }
  }, []);

  useEffect(() => {
    const newData = {
      ...item,
      // recommanded: values?.recommanded,
      screeningName: item?.screeningName.map((item, i) => {
        return {
          ...item,
          received: values?.received[i]?.received,
          isRecommended: values?.isRecommended[i]?.isRecommended,
        };
      }),
    };

    onValueChange(newData);
  }, [values]);

  return (
    <tr>
      <td>{item.type}</td>
      <td>
        {item.screeningName.map((e, i) => {
          return (
            <p>
              {`${i + 1})`} {e.name}
            </p>
          );
        })}
      </td>
      <td>
        {item.screeningName.map((e, i) => {
          return (
            <p key={i}>
              {`${i + 1})`} {e.subTitle}
            </p>
          );
        })}
      </td>
      <td>
        {item.screeningName.map((e, i) => {
          return (
            <p>
              {`${i + 1})`}{" "}
              <select
                name="isRecommended"
                className={styles.selectMenu}
                value={values.isRecommended[i]?.isRecommended ?? false}
                onChange={(e) => {
                  setValues((p) => {
                    const newReceived = p.isRecommended.map((item, index) => {
                      if (index === i) {
                        return {
                          ...item,
                          isRecommended: e.target.value === "true" ? true : false,
                        };
                      }
                      return item;
                    });
                    return {
                      ...p,
                      isRecommended: newReceived,
                    };
                  });
                }}
              >
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>
            </p>
          );
        })}
      </td>
      <td>
        {item.screeningName.map((e, i) => {
          return (
            <p>
              {`${i + 1})`}{" "}
              <select
                name="received"
                className={styles.selectMenu}
                value={values.received[i]?.received ?? false}
                onChange={(e) => {
                  setValues((p) => {
                    const newReceived = p.received.map((item, index) => {
                      if (index === i) {
                        return {
                          ...item,
                          received: e.target.value === "true" ? true : false,
                        };
                      }
                      return item;
                    });
                    return {
                      ...p,
                      received: newReceived,
                    };
                  });
                }}
              >
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>
            </p>
          );
        })}
      </td>
    </tr>
  );
};

const Editpopup = ({ data, seteditmodelOpen, editmodelOpen }) => {
  const toast = useToast();
  const dispatch = useDispatch();
  const [visitVal, setVisitVal] = useState(
    data.follow_up === true ? "Follow Up" : "First Visit"
  );
  const [loading, setLoading] = useState(false);
  // console.log(data);
  const toggleModel = () => {
    seteditmodelOpen(false);
  };

  const screenRef = useRef([]);
  const [questions, setQuestions] = useState([...data.questions]);

  const updateData = () => {
    setLoading(true);
    let payload = {
      follow_up: visitVal === "Follow Up" ? true : false,
      first_visit: visitVal === "First Visit" ? true : false,
      questions: questions,
      screeningType: screenRef.current,
    };
    axios({
      method: "patch",
      url: `${process.env.REACT_APP_BASE_URL}/admin/screening/${data._id}`,
      data: payload,
    })
      .then(function (response) {
        // console.log(response.data);
        seteditmodelOpen(false);
        setLoading(false);
        dispatch({ type: REQUEST_MASTER_SCREEN });
        toast({
          // title: "Success.",
          description: "Successfully Updated.",
          status: "success",
          isClosable: true,
          position: "top-right",
        });
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
        seteditmodelOpen(false);
        toast({
          // title: "Success.",
          description: "Something went wrong.",
          status: "error",
          isClosable: true,
          position: "top-right",
        });
      });
  };

  return (
    <>
      <div className={styles.MainPopupContainer}>
        {editmodelOpen && (
          <div className={styles.PopupBox}>
            <p className={styles.closebtn}>
              <CgClose size={20} onClick={toggleModel} />
            </p>

            <div>
              <div className={styles.Popupheadercontainer}>
                <div className={styles.Header}>
                  <p className={styles.date}>Name</p>
                  <p className={styles.Birth}>
                    {data.name ? data.name : "John Robert"}
                  </p>
                </div>

                <div className={styles.Header}>
                  <p className={styles.date}>Date Of Birth</p>
                  <p className={styles.Birth}>
                    {data.dob ? data.dob : "12 Aug,2000"}
                  </p>
                </div>

                <div className={styles.Header}>
                  <p className={styles.date}>Appointment Date</p>
                  <p className={styles.Birth}>
                    {data.date ? moment(data.date).format("LL") : "08 Mar,2024"}
                  </p>
                </div>

                <div className={styles.Header}>
                  <p className={styles.date}>Visit</p>
                  {/* <p className={styles.Birth}>
                    {data.follow_up === true ? "Follow Up" : "First Visit"}
                  </p> */}
                  <select
                    name="visit"
                    className={styles.selectMenu}
                    value={visitVal}
                    onChange={(e) => {
                      setVisitVal(e.target.value);
                    }}
                  >
                    <option value="Follow Up">Follow Up</option>
                    <option value="First Visit">First Visit</option>
                  </select>
                </div>

                <div className={styles.Header}>
                  <p className={styles.date}>Sex</p>
                  <p className={styles.Birth}>
                    {data.sex ? data.sex : "Female"}
                  </p>
                </div>

                <div className={styles.Header}>
                  <p className={styles.date}>Race</p>
                  <p className={styles.Birth}>
                    {data.race ? data.race : "White"}
                    {/* <select name="race" value={raceVal} onChange={(e) => {
                    setRaceVal(e.target.value)
                  }}>
                    <option value="ASIAN">ASIAN</option>
                    <option value="WHITE">WHITE</option>
                    <option value="WHITE">BLACK</option>
                    <option value="NATIVE HAWAIIAN OR PACIFIC ISLANDER">NATIVE HAWAIIAN..</option>
                    <option value="AMERICAN INDIAN OR ALASKA NATIVE">AMERICAN INDIAN..</option>
                  </select> */}
                  </p>
                </div>
              </div>

              <div className={styles.ClientsDetailsContainer}>
                <div className={styles.ClientsDetails}>
                  <table>
                    <tr>
                      <th>Screening Type</th>
                      <th>Name Of Screening</th>
                      <th>Recommendation</th>
                      <th>Recommended</th>
                      <th>Received</th>
                    </tr>

                    {data.screeningType.map((item, index) => {
                      return (
                        <RowComponent
                          item={item}
                          key={index}
                          onValueChange={(d) => {
                            screenRef.current[index] = d;
                          }}
                        />
                      );
                    })}
                  </table>
                </div>
              </div>
              <div className={styles.OtherDetailsContainer}>
                <div className={styles.OtherDetails}>
                  {questions?.map((item, index) => {
                    return (
                      <div key={index}>
                        <h1>{item.question}</h1>
                        <select
                          name="question"
                          className={styles.selectMenu}
                          value={questions[index].answer}
                          onChange={(e) => {
                            setQuestions((p) => {
                              const newQuestions = p.map((item, i) => {
                                if (i === index) {
                                  return {
                                    ...item,
                                    answer: e.target.value,
                                  };
                                }
                                return item;
                              });
                              return newQuestions;
                            });
                          }}
                        >
                          <option value="Yes">Yes</option>
                          <option value="No">No</option>
                        </select>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className={styles.DownloadBtn} onClick={() => updateData()}>
              <button style={{ display: "flex", alignItems: "center" }}>
                {" "}
                {loading ? <Spinner color="white.500" mr={3} /> : null}
                Update
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Editpopup;
