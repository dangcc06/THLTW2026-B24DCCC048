import { Tabs } from 'antd';
import KnowledgeBlock from './KnowledgeBlock';
import Subject from './Subject';
import Question from './Question';
import Exam from './Exam';

const BT2 = () => {
	return (
		<div style={{ padding: 24 }}>
			<Tabs defaultActiveKey='1'>
				<Tabs.TabPane tab='Khối kiến thức' key='1'>
					<KnowledgeBlock />
				</Tabs.TabPane>

				<Tabs.TabPane tab='Môn học' key='2'>
					<Subject />
				</Tabs.TabPane>

				<Tabs.TabPane tab='Ngân hàng câu hỏi' key='3'>
					<Question />
				</Tabs.TabPane>

				<Tabs.TabPane tab='Đề thi' key='4'>
					<Exam />
				</Tabs.TabPane>
			</Tabs>
		</div>
	);
};

export default BT2;
