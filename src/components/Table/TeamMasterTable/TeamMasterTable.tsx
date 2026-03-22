import { useDisclosure } from "@chakra-ui/react";
import { Spin, Table } from "antd";
import { get } from "lodash";
import { useEffect, useMemo, useState } from "react";
import { FiEdit } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { useArticleMaster } from "../../../store/article/reducer";
import { useTeamMaster } from "../../../store/team/reducer";
import ArticleMasterEditDrawer from "../../drawer/ArticleMasterEditDrawer";
import TeamMasterEditDrawer from "../../drawer/TeamMasterEditDrawer";
import ArticleDeleteConfirmation from "../../modals/ArticleDeleteConfirmation";
import TeamDeleteModal from "../../modals/TeamDeleteModal";

interface Props {
  query: string;
}

const TeamMasterTable: React.FC<Props> = ({ query }) => {
  const dispatch = useDispatch();
  const { masterTeam, busy } = useTeamMaster();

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
      masterTeam.filter(search).map((value: any, index: number) => ({
        _id: value._id,
        key: index + 1,
        Index: index + 1,
        name: value.name,
        designation: value.designation.designation,
        image: value.image
          ? `${process.env.REACT_APP_IMAGE_URL}/${value.image.url}`
          : "/logo512.png",
        value: value,
      }))
    );
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [masterTeam, query]);

  const columns = [
    {
      title: "SR N0.",
      dataIndex: "Index",
      width: 80,
    },
    {
      title: "IMAGE",
      dataIndex: "image",
      width: 130,
      render: (r: any) => (
        <img
          style={{ width: "70px", height: "70px" }}
          src={`${r}`}
          alt="Blog"
        />
      ),
    },
    {
      title: "NAME",
      dataIndex: "name",
    },
    {
      title: "DESIGNATION",
      dataIndex: "designation",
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
            loading={busy && masterTeam.length === 0 ? true : false}
            scroll={{ y: "calc(68vh - 4em)", x: true }}
          />
        )}
      </div>

      {isDeleteOpen && targetData && (
        <TeamDeleteModal
          team={targetData}
          isOpen={isDeleteOpen}
          onClose={onDeleteClose}
        />
      )}
      {isViewOpen && (
        <TeamMasterEditDrawer
          isOpen={isViewOpen}
          onClose={onViewClose}
          team={targetData}
        />
      )}
    </>
  );
};

export default TeamMasterTable;
