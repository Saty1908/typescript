var books = new Set();
books.add('Pride and Prejudice');
books.add('war and Peace')
     .add('oliver Twist ');

     console.log(books);

     console.log('how many book ?',books.size);
     console.log('has oliver Twist ',books.has('oliver Twist'));
     books.delete('oliver Twist');
      console.log('has oliver Twist  Still',books.has('oliver Twist'));

      var data = [1,2,4,4,5,1,6,7,5,6,2,7];
      var set= new set(data);

      console.log('data.length',data.length);
      console.log('set.size',set.size);
      console.log(set);
      
