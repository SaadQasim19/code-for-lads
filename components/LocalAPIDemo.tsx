import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import {
  getLocalPosts,
  getLocalPostById,
  createLocalPost,
  updateLocalPost,
  deleteLocalPost,
  getLocalUsers,
  createLocalUser,
  deleteLocalUser,
} from '@/services/localApiService';

export default function LocalAPIDemo() {
  const [activeTab, setActiveTab] = useState('GET');
  const [loading, setLoading] = useState(false);
  const [responseText, setResponseText] = useState('Click a button to see results\n\n📡 JSON Server running on http://localhost:3000');
  const [users, setUsers] = useState<any[]>([]);
  const [posts, setPosts] = useState<any[]>([]);
  
  const [postId, setPostId] = useState('1');
  const [userId, setUserId] = useState('1');
  const [postTitle, setPostTitle] = useState('New Post');
  const [postBody, setPostBody] = useState('Post content here');
  const [postAuthor, setPostAuthor] = useState('Author Name');
  const [userName, setUserName] = useState('John Doe');
  const [userEmail, setUserEmail] = useState('john@example.com');
  const [userPhone, setUserPhone] = useState('03001234567');

  // GET - All Posts
  const handleGetAllPosts = async () => {
    setLoading(true);
    try {
      const result = await getLocalPosts();
      if (result.success) {
        setPosts(result.data);
        setResponseText(`✅ Fetched ${result.data.length} posts successfully`);
      } else {
        setResponseText(`❌ Error: ${result.error}`);
      }
    } catch (error) {
      setResponseText(`❌ Error: ${error}`);
    }
    setLoading(false);
  };

  // GET - Post by ID
  const handleGetPostById = async () => {
    setLoading(true);
    try {
      const result = await getLocalPostById(parseInt(postId));
      if (result.success) {
        setResponseText(`✅ Post ${result.data.id}:\n\n${result.data.title}\n\nBy: ${result.data.author}\n\n${result.data.body}`);
      } else {
        setResponseText(`❌ Error: ${result.error}`);
      }
    } catch (error) {
      setResponseText(`❌ Error: ${error}`);
    }
    setLoading(false);
  };

  // GET - All Users
  const handleGetAllUsers = async () => {
    setLoading(true);
    try {
      const result = await getLocalUsers();
      if (result.success) {
        setUsers(result.data);
        setResponseText(`✅ Fetched ${result.data.length} users successfully`);
      } else {
        setResponseText(`❌ Error: ${result.error}`);
      }
    } catch (error) {
      setResponseText(`❌ Error: ${error}`);
    }
    setLoading(false);
  };

  // POST - Create Post
  const handleCreatePost = async () => {
    setLoading(true);
    try {
      const result = await createLocalPost(postTitle, postBody, postAuthor);
      if (result.success) {
        setResponseText(`✅ Post created!\nID: ${result.data.id}\nTitle: ${result.data.title}\nAuthor: ${result.data.author}`);
      } else {
        setResponseText(`❌ Error: ${result.error}`);
      }
    } catch (error) {
      setResponseText(`❌ Error: ${error}`);
    }
    setLoading(false);
  };

  // POST - Create User
  const handleCreateUser = async () => {
    setLoading(true);
    try {
      const result = await createLocalUser(userName, userEmail, userPhone);
      if (result.success) {
        setResponseText(`✅ User created!\nID: ${result.data.id}\nName: ${result.data.name}\nEmail: ${result.data.email}`);
      } else {
        setResponseText(`❌ Error: ${result.error}`);
      }
    } catch (error) {
      setResponseText(`❌ Error: ${error}`);
    }
    setLoading(false);
  };

  // PUT - Update Post
  const handleUpdatePost = async () => {
    setLoading(true);
    try {
      const result = await updateLocalPost(parseInt(postId), postTitle, postBody, postAuthor);
      if (result.success) {
        setResponseText(`✅ Post ${postId} updated successfully!\n\nNew Title: ${result.data.title}`);
      } else {
        setResponseText(`❌ Error: ${result.error}`);
      }
    } catch (error) {
      setResponseText(`❌ Error: ${error}`);
    }
    setLoading(false);
  };

  // DELETE - Delete User
  const handleDeleteUser = async () => {
    setLoading(true);
    try {
      const result = await deleteLocalUser(parseInt(userId));
      if (result.success) {
        setUsers(users.filter(u => u.id !== parseInt(userId)));
        setResponseText(`✅ User ${userId} deleted successfully!`);
      } else {
        setResponseText(`❌ Error: ${result.error}`);
      }
    } catch (error) {
      setResponseText(`❌ Error: ${error}`);
    }
    setLoading(false);
  };

  const renderGET = () => (
    <ScrollView style={styles.content}>
      <View style={styles.section}>
        <ThemedText style={styles.subtitle}>Get All Posts</ThemedText>
        <TouchableOpacity style={styles.button} onPress={handleGetAllPosts} disabled={loading}>
          <ThemedText style={styles.buttonText}>📋 Fetch All Posts</ThemedText>
        </TouchableOpacity>
        {posts.length > 0 && (
          <View style={styles.resultBox}>
            <ThemedText style={styles.resultLabel}>Posts Found: {posts.length}</ThemedText>
            <ScrollView style={styles.resultScroll}>
              {posts.map((post: any) => (
                <View key={post.id} style={styles.resultItem}>
                  <ThemedText style={styles.itemId}>Post {post.id}</ThemedText>
                  <ThemedText style={styles.itemText}>{post.title}</ThemedText>
                  <ThemedText style={styles.itemAuthor}>By: {post.author}</ThemedText>
                </View>
              ))}
            </ScrollView>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.subtitle}>Get Post by ID</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Enter Post ID"
          value={postId}
          onChangeText={setPostId}
          keyboardType="numeric"
          placeholderTextColor="#999"
        />
        <TouchableOpacity style={styles.button} onPress={handleGetPostById} disabled={loading}>
          <ThemedText style={styles.buttonText}>🔍 Get Post</ThemedText>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.subtitle}>Get All Users</ThemedText>
        <TouchableOpacity style={styles.button} onPress={handleGetAllUsers} disabled={loading}>
          <ThemedText style={styles.buttonText}>👥 Fetch All Users</ThemedText>
        </TouchableOpacity>
        {users.length > 0 && (
          <View style={styles.resultBox}>
            <ThemedText style={styles.resultLabel}>Users Found: {users.length}</ThemedText>
            <ScrollView style={styles.resultScroll}>
              {users.map((user: any) => (
                <View key={user.id} style={styles.resultItem}>
                  <ThemedText style={styles.itemId}>User {user.id}</ThemedText>
                  <ThemedText style={styles.itemText}>{user.name}</ThemedText>
                  <ThemedText style={styles.itemAuthor}>{user.email}</ThemedText>
                </View>
              ))}
            </ScrollView>
          </View>
        )}
      </View>
    </ScrollView>
  );

  const renderPOST = () => (
    <ScrollView style={styles.content}>
      <View style={styles.section}>
        <ThemedText style={styles.subtitle}>Create Post</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Post Title"
          value={postTitle}
          onChangeText={setPostTitle}
          placeholderTextColor="#999"
        />
        <TextInput
          style={styles.input}
          placeholder="Author Name"
          value={postAuthor}
          onChangeText={setPostAuthor}
          placeholderTextColor="#999"
        />
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Post Body"
          value={postBody}
          onChangeText={setPostBody}
          multiline
          numberOfLines={4}
          placeholderTextColor="#999"
        />
        <TouchableOpacity style={styles.button} onPress={handleCreatePost} disabled={loading}>
          <ThemedText style={styles.buttonText}>✅ Create Post</ThemedText>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.subtitle}>Create User</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="User Name"
          value={userName}
          onChangeText={setUserName}
          placeholderTextColor="#999"
        />
        <TextInput
          style={styles.input}
          placeholder="User Email"
          value={userEmail}
          onChangeText={setUserEmail}
          keyboardType="email-address"
          placeholderTextColor="#999"
        />
        <TextInput
          style={styles.input}
          placeholder="User Phone"
          value={userPhone}
          onChangeText={setUserPhone}
          keyboardType="phone-pad"
          placeholderTextColor="#999"
        />
        <TouchableOpacity style={styles.button} onPress={handleCreateUser} disabled={loading}>
          <ThemedText style={styles.buttonText}>✅ Create User</ThemedText>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  const renderPUT = () => (
    <ScrollView style={styles.content}>
      <View style={styles.section}>
        <ThemedText style={styles.subtitle}>Update Post</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Post ID to Update"
          value={postId}
          onChangeText={setPostId}
          keyboardType="numeric"
          placeholderTextColor="#999"
        />
        <TextInput
          style={styles.input}
          placeholder="New Title"
          value={postTitle}
          onChangeText={setPostTitle}
          placeholderTextColor="#999"
        />
        <TextInput
          style={styles.input}
          placeholder="Author Name"
          value={postAuthor}
          onChangeText={setPostAuthor}
          placeholderTextColor="#999"
        />
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="New Body"
          value={postBody}
          onChangeText={setPostBody}
          multiline
          numberOfLines={4}
          placeholderTextColor="#999"
        />
        <TouchableOpacity style={styles.button} onPress={handleUpdatePost} disabled={loading}>
          <ThemedText style={styles.buttonText}>🔄 Update Post</ThemedText>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  const renderDELETE = () => (
    <ScrollView style={styles.content}>
      <View style={styles.section}>
        <ThemedText style={styles.subtitle}>Delete User</ThemedText>
        <TouchableOpacity style={styles.button} onPress={handleGetAllUsers} disabled={loading}>
          <ThemedText style={styles.buttonText}>👥 Load All Users</ThemedText>
        </TouchableOpacity>
        
        {users.length > 0 && (
          <View style={styles.resultBox}>
            <ThemedText style={styles.resultLabel}>Users: {users.length}</ThemedText>
            <ScrollView style={styles.userListScroll}>
              {users.map((user: any) => (
                <View key={user.id} style={styles.userDeleteItem}>
                  <View style={styles.userInfo}>
                    <ThemedText style={styles.itemId}>User {user.id}</ThemedText>
                    <ThemedText style={styles.itemText}>{user.name}</ThemedText>
                    <ThemedText style={styles.itemEmail}>{user.email}</ThemedText>
                  </View>
                  <TouchableOpacity
                    style={styles.deleteBtn}
                    onPress={() => {
                      setUserId(user.id.toString());
                      Alert.alert(
                        'Delete User',
                        `Delete ${user.name}?`,
                        [
                          { text: 'Cancel' },
                          {
                            text: 'Delete',
                            onPress: handleDeleteUser,
                            style: 'destructive',
                          },
                        ]
                      );
                    }}
                    disabled={loading}
                  >
                    <ThemedText style={styles.deleteBtnText}>🗑️</ThemedText>
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        <ThemedText style={styles.subtitle}>Or Enter User ID</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="User ID"
          value={userId}
          onChangeText={setUserId}
          keyboardType="numeric"
          placeholderTextColor="#999"
        />
        <TouchableOpacity
          style={[styles.button, styles.deleteButton]}
          onPress={() => {
            Alert.alert(
              'Delete User',
              `Delete user ${userId}?`,
              [
                { text: 'Cancel' },
                {
                  text: 'Delete',
                  onPress: handleDeleteUser,
                  style: 'destructive',
                },
              ]
            );
          }}
          disabled={loading}
        >
          <ThemedText style={styles.buttonText}>🗑️ Delete User</ThemedText>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText style={styles.title}>📡 Local JSON Server</ThemedText>
        <ThemedText style={styles.subtitle}>Your Own Database</ThemedText>
      </View>

      <View style={styles.tabs}>
        {['GET', 'POST', 'PUT', 'DELETE'].map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <ThemedText style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </View>

      {activeTab === 'GET' && renderGET()}
      {activeTab === 'POST' && renderPOST()}
      {activeTab === 'PUT' && renderPUT()}
      {activeTab === 'DELETE' && renderDELETE()}

      <View style={styles.responseContainer}>
        <ThemedText style={styles.responseLabel}>Response:</ThemedText>
        <ScrollView style={styles.responseBox}>
          <ThemedText style={styles.responseText}>
            {loading ? '⏳ Loading...' : responseText}
          </ThemedText>
        </ScrollView>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#007AFF',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    opacity: 0.6,
  },
  activeTabText: {
    opacity: 1,
    color: '#007AFF',
  },
  content: {
    flex: 1,
    padding: 15,
  },
  section: {
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
    fontSize: 14,
    backgroundColor: '#fff',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
    paddingTop: 10,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 10,
  },
  deleteButton: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  resultBox: {
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    marginTop: 10,
    overflow: 'hidden',
  },
  resultLabel: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#e8e8e8',
    fontSize: 12,
    fontWeight: '600',
  },
  resultScroll: {
    maxHeight: 150,
  },
  userListScroll: {
    maxHeight: 200,
  },
  resultItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#efefef',
  },
  itemId: {
    fontSize: 11,
    fontWeight: '700',
    color: '#007AFF',
    marginBottom: 4,
  },
  itemText: {
    fontSize: 13,
    color: '#333',
    marginBottom: 4,
  },
  itemAuthor: {
    fontSize: 11,
    color: '#666',
  },
  itemEmail: {
    fontSize: 11,
    color: '#666',
    marginTop: 4,
  },
  userDeleteItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#efefef',
  },
  userInfo: {
    flex: 1,
  },
  deleteBtn: {
    backgroundColor: '#FF3B30',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  deleteBtnText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  responseContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    maxHeight: 120,
  },
  responseLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 5,
    color: '#333',
  },
  responseBox: {
    backgroundColor: '#f0f0f0',
    borderRadius: 6,
    padding: 10,
  },
  responseText: {
    fontSize: 12,
    color: '#333',
  },
});
