import React from "react";
import styles from "./Popup.module.scss";
import { CgClose } from "react-icons/cg";
// import { SlArrowDown } from "react-icons/sl";
import { useState } from "react";
import moment from "moment";
import generatePDF, { Resolution, Margin } from 'react-to-pdf';

const Popup = ({ data, setModelOpen, modelOpen }) => {
    // console.log(data);
    const toggleModel = () => {
        setModelOpen(false);
    };

    const options = {
        method: 'save',
        filename: `CancerApp ${data.name} Screening.pdf`,
        page: {
            margin: Margin.SMALL,
            format: 'letter',
            orientation: 'landscape',
        },
        canvas: {
            mimeType: 'image/png',
            qualityRatio: 1
        },
        overrides: {
            pdf: {
                compress: true
            },
            canvas: {
                useCORS: true,
                allowTaint: true,
                // proxy: "https://clinet-test.sgp1.digitaloceanspaces.com"
            }
        },
    };

    const getTargetElement = () => document.getElementById('content-id');

    return (
        <>
            <div className={styles.MainPopupContainer}>
                {modelOpen && (
                    <div className={styles.PopupBox}>
                        <p className={styles.closebtn}>
                            <CgClose size={20} onClick={toggleModel} />
                        </p>

                        <div id="content-id">
                            <div className={styles.Popupheadercontainer}>
                                {/* <div className={styles.Header1}>
                                    <img
                                        src={
                                            data.userId?.profileImage
                                                ? `${process.env.REACT_APP_IMAGE_URL}/${data.userId?.profileImage?.url}`
                                                : "/profile.png"
                                        }
                                        alt="cancerApp"
                                    />

                                    <div className={styles.Header1Content}>
                                        <p className={styles.HeadingNames}>
                                            {data.name ? data.name : "John Robert"}
                                        </p>
                                        <p className={styles.HeadingEmails}>{data.userId.email ? data.userId.email : "robertjohn@gmail.com"}</p>
                                    </div>
                                </div> */}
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
                                    <p className={styles.Birth}>
                                        {data.follow_up === true ? "Follow Up" : "First Visit"}
                                    </p>
                                </div>

                                <div className={styles.Header}>
                                    <p className={styles.date}>Sex</p>
                                    <p className={styles.Birth}>{data.sex ? data.sex : "Female"}</p>
                                </div>

                                <div className={styles.Header}>
                                    <p className={styles.date}>Race</p>
                                    <p className={styles.Birth}>
                                        {data.race ? data.race : "White"}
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
                                                <tr key={index}>
                                                    <td>{item.type}</td>
                                                    <td>
                                                        {item.screeningName.map((e, i) => {
                                                            return (
                                                                <p key={i}>
                                                                    {`${i + 1})`} {e.name}
                                                                </p>
                                                            );
                                                        })}
                                                    </td>
                                                    {/* <td>{item.recommendation}</td>
                                                <td>{item.recommended}</td> */}
                                                    {/* <td>Clinical Breast exam (woman's only)</td> */}
                                                    <td>
                                                        {item.screeningName.map((e, i) => {
                                                            return (
                                                                <p key={i}>
                                                                    {`${i + 1})`} {e.subTitle}
                                                                </p>
                                                            );
                                                        })}
                                                    </td>
                                                    {/* <td>{item.recommanded? "Yes" : "No"}</td> */}
                                                    <td>
                                                        {item.screeningName.map((e, i) => {
                                                            return (
                                                                <p key={i}>
                                                                    {`${i + 1})`}{" "}
                                                                    {e.isRecommended === true ? "Yes" : "No"}
                                                                </p>
                                                            );
                                                        })}
                                                    </td>
                                                    <td>
                                                        {item.screeningName.map((e, i) => {
                                                            return (
                                                                <p key={i}>
                                                                    {`${i + 1})`}{" "}
                                                                    {e.received === true ? "Yes" : "No"}
                                                                </p>
                                                            );
                                                        })}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </table>
                                </div>
                            </div>
                            <div className={styles.OtherDetailsContainer}>
                                <div className={styles.OtherDetails}>
                                    {data.questions.length !== 0
                                        ? data.questions.slice(0, 3).map((item, index) => {
                                            return (
                                                <div key={index}>
                                                    <h1>{item.question}</h1>
                                                    <p>{item.answer ? item.answer : "No"}</p>
                                                </div>
                                            );
                                        })
                                        : null}
                                </div>
                            </div>


                            {data.questions.length !== 0
                                ? data.questions.slice(-1).map((item, index) => {
                                    return (
                                        <div className={styles.EducationDetail} key={index}>
                                            <h1>{item.question}</h1>
                                            <p>{item.answer ? item.answer : "No"}</p>
                                        </div>
                                    );
                                })
                                : null}
                        </div>


                        <div className={styles.DownloadBtn} onClick={() => generatePDF(getTargetElement, options)}>
                            <button>Download Report</button>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default Popup;
