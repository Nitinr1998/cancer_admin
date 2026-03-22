import { useDisclosure } from "@chakra-ui/react";
import { Spin, Table } from "antd";
import { get } from "lodash";
import { useEffect, useMemo, useState } from "react";
import { FiEdit } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { useReelMaster } from "../../../store/reels/reducer";
import ReelMasterEditDrawer from "../../drawer/ReelMasterEditDrawer";
import ReelDeleteModal from "../../modals/ReelDeleteModal";

interface Props {
  query: string;
}

const ReelsMasterTable: React.FC<Props> = ({ query }) => {
  const dispatch = useDispatch();
  const { masterReels, busy } = useReelMaster();

  const searchColumns = useMemo(() => ["title", "value.tagId"], []);

  const search = (account: Record<string, any>) => {
    return searchColumns.some((column) => {
      return (
        get(account, column, "")
          .toString()
          .toLowerCase()
          .indexOf(query.toLowerCase()) > -1
      );
    });
  };
  const [targetData, setTargetData] = useState<any>();

  const updates = (value: any) => {
    setTargetData(value);
    onViewOpen();
  };

  const {
    isOpen: isViewOpen,
    onOpen: onViewOpen,
    onClose: onViewClose,
  } = useDisclosure();
  const {
    isOpen: isDeleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();

  const deletes = (value: any) => {
    setTargetData(value);
    onDeleteOpen();
    // console.log(eventMaster);
  };

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setData(
      masterReels.filter(search).map((value: any, index: number) => ({
        _id: value._id,
        key: index + 1,
        Index: index + 1,
        title: value.title,
        caption:
          value.caption.slice(0, 40) +
          (`${value.caption}`.length > 40 ? "..." : ""),
        videoId: value.videoId
          ? `${process.env.REACT_APP_IMAGE_URL}/${value.videoId.url}`
          : "/logo512.png",
        value: value,
      }))
    );
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [masterReels, query]);

  const columns = [
    {
      title: "SR N0.",
      dataIndex: "Index",
      width: 80,
    },
    {
      title: "VIDEO",
      dataIndex: "value",
      width: 130,
      render: (r: any) => (
        // <img
        //   style={{ width: "70px", height: "70px" }}
        //   src={`${r}`}
        //   alt="Blog"
        // />
        <>
          {r.videoId ? (
            <video controls style={{ width: "70px", height: "70px" }}>
              <source
                src={`${process.env.REACT_APP_IMAGE_URL}/${r.videoId.url}`}
                type="video/mp4"
              />
            </video>
          ) : (
            <img
              style={{ width: "70px", height: "70px" }}
              src={`${process.env.REACT_APP_IMAGE_URL}/${r.imageId.url}`}
              alt="reel"
            />
          )}
        </>
      ),
    },
    {
      title: "TITLE",
      dataIndex: "title",
    },
    {
      title: "CAPTION",
      dataIndex: "caption",
    },
    {
      title: "ACTION",
      dataIndex: "value",
      render: (value: any) => (
        <>
          <button
            className="editbtn"
            onClick={() => {
              updates(value);
            }}
          >
            <FiEdit className="icon" />
          </button>
          <button
            className="deletebtn"
            onClick={() => {
              deletes(value);
            }}
          >
            <RiDeleteBin6Line className="icon" />
          </button>
        </>
      ),
    },
  ];

  return (
    <>
      <div
        style={{
          width: "92vw",
          maxWidth: "92vw",
          height: "86vh",
          top: "6vh ",
          left: "4vw",
          position: "relative",
        }}
      >
        {loading ? (
          <Spin size="large" />
        ) : (
          <Table
            columns={columns}
            dataSource={data}
            loading={busy && masterReels.length === 0 ? true : false}
            scroll={{ y: "calc(68vh - 4em)", x: true }}
          />
        )}
      </div>

      {isDeleteOpen && targetData && (
        <ReelDeleteModal
          reel={targetData}
          isOpen={isDeleteOpen}
          onClose={onDeleteClose}
        />
      )}
      {isViewOpen && (
        <ReelMasterEditDrawer
          isOpen={isViewOpen}
          onClose={onViewClose}
          reel={targetData}
        />
      )}
    </>
  );
};

export default ReelsMasterTable;
