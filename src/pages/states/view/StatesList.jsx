import React, { useState, useEffect } from 'react'

import { API_BASE_URL, ENDPOINT } from '../../../endpoints/endpoints'
import Avatar from 'antd/es/avatar/Avatar'
import { Spin, Table, Tag, message } from 'antd'
import { flex, width } from '@mui/system'

const StatesList = () => {
    const [states, setStates] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchStates()
    }, [])

    const fetchStates = async () => {
        try {
            setLoading(true)
            const url = ENDPOINT.STATES.LIST.replace('{API_BASE_URL}', API_BASE_URL)

            const response = await fetch(url)
            if (!response.ok) {
                throw new Error('Network Error')
            }

            const data = await response.json()
            setStates(data)
        } catch (error) {
            console.error("Error Fetch States", error);
            message.error("States could not be fetch")

        } finally {
            setLoading(false);
        }
    };

// Design table columns
    const columns = [
        {
            title: 'ID', 
            dataIndex: 'id', 
            key: 'id', 
            width: 80,
        },
        {
            title: 'State Name', 
            dataIndex: 'name', 
            key: 'name', 
            sorter: (a, b) => a.name.localeCompare(b.name)
        },
        {
            title: 'Townships', 
            dataIndex: 'townships',
            key: 'townships',
            render: (townshipsArray) => {
                if (!townshipsArray || townshipsArray.length === 0) {
                    return <span style={{ color: '#bfbfbf', fontSize: '12px' }}>None</span>;
                }
                
                return (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {townshipsArray.map((township) => (
                            <Tag color="blue" key={township.id}>
                                {township.name} 
                            </Tag>
                        ))}
                    </div>
                );
            }
        }
    ]

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
                <Spin size='large' description="Loading States" />
            </div>
        )
    }

    return (
        <div style={{ padding: '24px', background: '#ffffff', borderRadius: '8px' }}>
            <h2>States List</h2>
            <Table
                dataSource={states}
                columns={columns}
                rowKey="id"

            />
        </div>
    )
}

export default StatesList